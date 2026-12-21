<?php

use App\Http\Controllers\FavoriteController;
use App\Http\Controllers\WeatherController;
use Illuminate\Support\Facades\Route;

// Every route here is served under /api (see bootstrap/app.php).
Route::get('/cities', [WeatherController::class, 'searchCities']);
Route::get('/weather', [WeatherController::class, 'show']);

Route::get('/favorites', [FavoriteController::class, 'index']);
Route::post('/favorites', [FavoriteController::class, 'store']);
Route::delete('/favorites/{favorite}', [FavoriteController::class, 'destroy']);
