<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;

class FavoriteController extends Controller
{
    /** GET /api/favorites */
    public function index(): JsonResponse
    {
        return response()->json(Favorite::orderBy('created_at')->get());
    }

    /** POST /api/favorites : saving the same place twice returns the saved one. */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'country' => ['nullable', 'string', 'max:100'],
            'admin1' => ['nullable', 'string', 'max:100'],
            'latitude' => ['required', 'numeric', 'between:-90,90'],
            'longitude' => ['required', 'numeric', 'between:-180,180'],
        ]);

        // Match on rounded coordinates, the precision the table stores.
        $favorite = Favorite::firstOrCreate(
            [
                'latitude' => round($validated['latitude'], 4),
                'longitude' => round($validated['longitude'], 4),
            ],
            Arr::only($validated, ['name', 'country', 'admin1'])
        );

        return response()->json($favorite, $favorite->wasRecentlyCreated ? 201 : 200);
    }

    /** DELETE /api/favorites/{favorite} */
    public function destroy(Favorite $favorite): JsonResponse
    {
        $favorite->delete();

        return response()->json(null, 204);
    }
}
