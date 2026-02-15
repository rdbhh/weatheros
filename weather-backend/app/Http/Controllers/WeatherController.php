<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class WeatherController extends Controller
{
    public function getWeather(Request $request)
    {
        $city = $request->query('city');

        if (!$city) {
            return response()->json(['error' => 'City is required'], 400);
        }

        $apiKey = env('WEATHER_API_KEY');
        $url = "https://api.openweathermap.org/data/2.5/weather?q={$city}&appid={$apiKey}&units=metric";

        $response = Http::get($url);

        if ($response->failed()) {
            return response()->json([
                'error' => $response->json()['message'] ?? 'Weather API request failed'
            ], $response->status());
        }

        $data = $response->json();

        // Defensive check: make sure expected keys exist
        if (!isset($data['main']) || !isset($data['weather'][0])) {
            return response()->json([
                'error' => $data['message'] ?? 'Unexpected response from weather API',
                'raw'   => $data
            ], 500);
        }

        return response()->json([
            'temperature' => $data['main']['temp'],
            'feels_like'  => $data['main']['feels_like'],
            'humidity'    => $data['main']['humidity'],
            'wind_speed'  => $data['wind']['speed'],
            'description' => $data['weather'][0]['description'],
        ]);
    }
}
