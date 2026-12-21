<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('favorites', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('country', 100)->nullable();
            $table->string('admin1', 100)->nullable(); // region, e.g. "Rabat-Salé-Kénitra"
            $table->decimal('latitude', 7, 4);
            $table->decimal('longitude', 7, 4);
            $table->timestamps();

            $table->unique(['latitude', 'longitude']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favorites');
    }
};
