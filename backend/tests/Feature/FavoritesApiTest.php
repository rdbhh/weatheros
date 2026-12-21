<?php

namespace Tests\Feature;

use App\Models\Favorite;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class FavoritesApiTest extends TestCase
{
    use RefreshDatabase;

    private array $rabat = [
        'name' => 'Rabat', 'country' => 'Morocco', 'admin1' => 'Rabat-Salé-Kénitra',
        'latitude' => 34.01325, 'longitude' => -6.83255,
    ];

    public function test_a_city_can_be_saved_and_listed(): void
    {
        $this->postJson('/api/favorites', $this->rabat)
            ->assertCreated()
            ->assertJsonPath('name', 'Rabat')
            ->assertJsonPath('latitude', 34.0133);

        $this->getJson('/api/favorites')->assertOk()->assertJsonCount(1)->assertJsonPath('0.country', 'Morocco');
    }

    public function test_saving_the_same_city_twice_keeps_one_row(): void
    {
        $this->postJson('/api/favorites', $this->rabat)->assertCreated();
        $this->postJson('/api/favorites', $this->rabat)->assertOk();

        $this->assertSame(1, Favorite::count());
    }

    public function test_a_favorite_can_be_removed(): void
    {
        $id = $this->postJson('/api/favorites', $this->rabat)->json('id');

        $this->deleteJson("/api/favorites/{$id}")->assertNoContent();
        $this->assertSame(0, Favorite::count());
        $this->deleteJson("/api/favorites/{$id}")->assertNotFound();
    }

    public function test_a_favorite_needs_a_name_and_real_coordinates(): void
    {
        $this->postJson('/api/favorites', ['latitude' => 200, 'longitude' => 0])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'latitude']);
    }
}
