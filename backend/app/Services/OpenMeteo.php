<?php

namespace App\Services;

use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Support\Facades\Http;

/**
 * Talks to the free Open-Meteo APIs (no key needed) and returns tidy arrays
 * that the frontend can use directly.
 */
class OpenMeteo
{
    private const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
    private const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
    private const AIR_QUALITY_URL = 'https://air-quality-api.open-meteo.com/v1/air-quality';

    /** WMO weather codes, as documented by Open-Meteo. */
    private const CONDITIONS = [
        0 => 'Clear sky',
        1 => 'Mainly clear',
        2 => 'Partly cloudy',
        3 => 'Overcast',
        45 => 'Fog',
        48 => 'Freezing fog',
        51 => 'Light drizzle',
        53 => 'Drizzle',
        55 => 'Heavy drizzle',
        56 => 'Freezing drizzle',
        57 => 'Heavy freezing drizzle',
        61 => 'Light rain',
        63 => 'Rain',
        65 => 'Heavy rain',
        66 => 'Freezing rain',
        67 => 'Heavy freezing rain',
        71 => 'Light snow',
        73 => 'Snow',
        75 => 'Heavy snow',
        77 => 'Snow grains',
        80 => 'Light showers',
        81 => 'Showers',
        82 => 'Violent showers',
        85 => 'Snow showers',
        86 => 'Heavy snow showers',
        95 => 'Thunderstorm',
        96 => 'Thunderstorm with hail',
        99 => 'Thunderstorm with heavy hail',
    ];

    public static function condition(?int $code): string
    {
        return self::CONDITIONS[$code] ?? 'Unknown';
    }

    /**
     * Cities whose name starts with $query.
     *
     * @throws RequestException|ConnectionException
     */
    public function searchCities(string $query, int $count = 6): array
    {
        $data = Http::timeout(10)->get(self::GEOCODING_URL, [
            'name' => $query,
            'count' => $count,
            'language' => 'en',
            'format' => 'json',
        ])->throw()->json();

        // Open-Meteo leaves out "results" entirely when nothing matches.
        return array_map(fn (array $place) => [
            'name' => $place['name'],
            'country' => $place['country'] ?? null,
            'admin1' => $place['admin1'] ?? null,
            'latitude' => $place['latitude'],
            'longitude' => $place['longitude'],
        ], $data['results'] ?? []);
    }

    /**
     * Current conditions, the next 24 hours and 7 days for one place.
     *
     * @throws RequestException|ConnectionException
     */
    public function weather(float $latitude, float $longitude): array
    {
        $data = Http::timeout(10)->get(self::FORECAST_URL, [
            'latitude' => $latitude,
            'longitude' => $longitude,
            'current' => 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,'
                .'weather_code,pressure_msl,wind_speed_10m,wind_direction_10m',
            'hourly' => 'temperature_2m,precipitation_probability,weather_code,is_day',
            'daily' => 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,'
                .'uv_index_max,precipitation_probability_max',
            'timezone' => 'auto',
            'forecast_days' => 7,
        ])->throw()->json();

        $current = $data['current'];

        return [
            'timezone' => $data['timezone'],
            'current' => [
                'time' => $current['time'],
                'temperature' => $current['temperature_2m'],
                'feels_like' => $current['apparent_temperature'],
                'humidity' => $current['relative_humidity_2m'],
                'precipitation' => $current['precipitation'],
                'pressure' => $current['pressure_msl'],
                'wind_speed' => $current['wind_speed_10m'],
                'wind_direction' => $current['wind_direction_10m'],
                'weather_code' => $current['weather_code'],
                'condition' => self::condition($current['weather_code']),
                'is_day' => (bool) $current['is_day'],
            ],
            'hourly' => $this->nextHours($data['hourly'], $current['time']),
            'daily' => $this->days($data['daily']),
            'air_quality' => $this->airQuality($latitude, $longitude),
        ];
    }

    /** The 24 hourly slots starting at the current hour (times are local to the place). */
    private function nextHours(array $hourly, string $now): array
    {
        $thisHour = substr($now, 0, 13); // "2026-12-20T23"
        $start = 0;
        foreach ($hourly['time'] as $i => $time) {
            if (substr($time, 0, 13) >= $thisHour) {
                $start = $i;
                break;
            }
        }

        $hours = [];
        foreach (array_slice($hourly['time'], $start, 24, true) as $i => $time) {
            $hours[] = [
                'time' => $time,
                'temperature' => $hourly['temperature_2m'][$i],
                'precipitation_probability' => $hourly['precipitation_probability'][$i],
                'weather_code' => $hourly['weather_code'][$i],
                'is_day' => (bool) $hourly['is_day'][$i],
            ];
        }

        return $hours;
    }

    private function days(array $daily): array
    {
        $days = [];
        foreach ($daily['time'] as $i => $date) {
            $days[] = [
                'date' => $date,
                'weather_code' => $daily['weather_code'][$i],
                'condition' => self::condition($daily['weather_code'][$i]),
                'max' => $daily['temperature_2m_max'][$i],
                'min' => $daily['temperature_2m_min'][$i],
                'sunrise' => $daily['sunrise'][$i],
                'sunset' => $daily['sunset'][$i],
                'uv_index_max' => $daily['uv_index_max'][$i],
                'precipitation_probability' => $daily['precipitation_probability_max'][$i],
            ];
        }

        return $days;
    }

    /** Air quality is a bonus: if that API is down, the rest of the page still works. */
    private function airQuality(float $latitude, float $longitude): ?array
    {
        try {
            $current = Http::timeout(10)->get(self::AIR_QUALITY_URL, [
                'latitude' => $latitude,
                'longitude' => $longitude,
                'current' => 'european_aqi,pm2_5,pm10',
                'timezone' => 'auto',
            ])->throw()->json('current');
        } catch (RequestException|ConnectionException) {
            return null;
        }

        return $current ? [
            'european_aqi' => $current['european_aqi'] ?? null,
            'pm2_5' => $current['pm2_5'] ?? null,
            'pm10' => $current['pm10'] ?? null,
        ] : null;
    }
}
