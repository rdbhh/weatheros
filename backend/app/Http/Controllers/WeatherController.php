<?php

namespace App\Http\Controllers;

use App\Services\OpenMeteo;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WeatherController extends Controller
{
    public function __construct(private OpenMeteo $openMeteo)
    {
    }

    /** GET /api/cities?q=rab : city suggestions for the search box. */
    public function searchCities(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:2', 'max:100'],
        ]);

        try {
            return response()->json($this->openMeteo->searchCities($validated['q']));
        } catch (RequestException|ConnectionException) {
            return $this->unavailable();
        }
    }

    /** GET /api/weather?lat=34.02&lon=-6.83 : all the weather for one place. */
    public function show(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'lat' => ['required', 'numeric', 'between:-90,90'],
            'lon' => ['required', 'numeric', 'between:-180,180'],
        ]);

        try {
            return response()->json(
                $this->openMeteo->weather((float) $validated['lat'], (float) $validated['lon'])
            );
        } catch (RequestException|ConnectionException) {
            return $this->unavailable();
        }
    }

    private function unavailable(): JsonResponse
    {
        return response()->json(['message' => 'The weather service is not answering. Try again in a moment.'], 502);
    }
}
