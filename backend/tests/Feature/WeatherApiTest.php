<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class WeatherApiTest extends TestCase
{
    private function fakeOpenMeteo(bool $airQualityDown = false): void
    {
        $hours = [];
        for ($h = 0; $h < 48; $h++) {
            $hours[] = sprintf('2026-12-%02dT%02d:00', 20 + intdiv($h, 24), $h % 24);
        }

        Http::fake([
            'https://geocoding-api.open-meteo.com/*' => Http::response(['results' => [[
                'id' => 2538475, 'name' => 'Rabat', 'latitude' => 34.01325, 'longitude' => -6.83255,
                'country' => 'Morocco', 'admin1' => 'Rabat-Salé-Kénitra', 'timezone' => 'Africa/Casablanca',
            ]]]),
            'https://api.open-meteo.com/*' => Http::response([
                'timezone' => 'Africa/Casablanca',
                'current' => [
                    'time' => '2026-12-20T23:45', 'temperature_2m' => 12.4, 'relative_humidity_2m' => 81,
                    'apparent_temperature' => 10.9, 'is_day' => 0, 'precipitation' => 0.0, 'weather_code' => 3,
                    'pressure_msl' => 1019.2, 'wind_speed_10m' => 9.7, 'wind_direction_10m' => 250,
                ],
                'hourly' => [
                    'time' => $hours,
                    'temperature_2m' => array_fill(0, 48, 11.0),
                    'precipitation_probability' => array_fill(0, 48, 10),
                    'weather_code' => array_fill(0, 48, 2),
                    'is_day' => array_fill(0, 48, 0),
                ],
                'daily' => [
                    'time' => ['2026-12-20', '2026-12-21'],
                    'weather_code' => [3, 61],
                    'temperature_2m_max' => [17.1, 15.0],
                    'temperature_2m_min' => [9.2, 8.8],
                    'sunrise' => ['2026-12-20T07:28', '2026-12-21T07:29'],
                    'sunset' => ['2026-12-20T17:21', '2026-12-21T17:22'],
                    'uv_index_max' => [2.9, 1.5],
                    'precipitation_probability_max' => [5, 70],
                ],
            ]),
            'https://air-quality-api.open-meteo.com/*' => $airQualityDown
                ? Http::response('down', 500)
                : Http::response(['current' => ['european_aqi' => 34, 'pm2_5' => 8.1, 'pm10' => 15.3]]),
        ]);
    }

    public function test_city_search_returns_tidy_places(): void
    {
        $this->fakeOpenMeteo();

        $this->getJson('/api/cities?q=rab')
            ->assertOk()
            ->assertExactJson([[
                'name' => 'Rabat', 'country' => 'Morocco', 'admin1' => 'Rabat-Salé-Kénitra',
                'latitude' => 34.01325, 'longitude' => -6.83255,
            ]]);
    }

    public function test_city_search_with_no_match_returns_an_empty_list(): void
    {
        Http::fake(['https://geocoding-api.open-meteo.com/*' => Http::response(['generationtime_ms' => 0.3])]);

        $this->getJson('/api/cities?q=zzzzzz')->assertOk()->assertExactJson([]);
    }

    public function test_city_search_needs_two_letters(): void
    {
        $this->getJson('/api/cities?q=r')->assertUnprocessable();
    }

    public function test_weather_has_current_next_24_hours_days_and_air(): void
    {
        $this->fakeOpenMeteo();

        $response = $this->getJson('/api/weather?lat=34.01&lon=-6.83')->assertOk();

        $response->assertJsonPath('current.temperature', 12.4)
            ->assertJsonPath('current.condition', 'Overcast')
            ->assertJsonPath('current.is_day', false)
            ->assertJsonPath('daily.1.condition', 'Light rain')
            ->assertJsonPath('daily.0.sunrise', '2026-12-20T07:28')
            ->assertJsonPath('air_quality.european_aqi', 34)
            ->assertJsonCount(24, 'hourly')
            // The list starts at the current hour (23:00), not at midnight.
            ->assertJsonPath('hourly.0.time', '2026-12-20T23:00')
            ->assertJsonPath('hourly.23.time', '2026-12-21T22:00');
    }

    public function test_weather_still_works_when_air_quality_is_down(): void
    {
        $this->fakeOpenMeteo(airQualityDown: true);

        $this->getJson('/api/weather?lat=34.01&lon=-6.83')
            ->assertOk()
            ->assertJsonPath('air_quality', null);
    }

    public function test_weather_returns_502_when_open_meteo_is_down(): void
    {
        Http::fake(['https://api.open-meteo.com/*' => Http::response('down', 503)]);

        $this->getJson('/api/weather?lat=34.01&lon=-6.83')->assertStatus(502);
    }

    public function test_weather_rejects_impossible_coordinates(): void
    {
        $this->getJson('/api/weather?lat=95&lon=-6.83')->assertUnprocessable();
    }

    public function test_the_react_app_is_allowed_by_cors(): void
    {
        $this->fakeOpenMeteo();

        $this->getJson('/api/cities?q=rab', ['Origin' => 'http://localhost:5173'])
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    }
}
