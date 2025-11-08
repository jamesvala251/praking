<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Tariff;
use App\Models\Location;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $loc = Location::firstOrCreate(['name' => 'Rajkot Railway Junction']);
        User::firstOrCreate(
            ['email' => 'admin@parking.local'],
            ['name' => 'Admin', 'password' => Hash::make('password'), 'role' => 'admin', 'location_id' => $loc->id]
        );

        $defaults = [
            ['duration_hours' => 2, 'rate' => 15, 'vehicle_type' => '2w'],
            ['duration_hours' => 6, 'rate' => 20, 'vehicle_type' => '2w'],
            ['duration_hours' => 12, 'rate' => 30, 'vehicle_type' => '2w'],
            ['duration_hours' => 24, 'rate' => 40, 'vehicle_type' => '2w'],
            ['duration_hours' => 2, 'rate' => 30, 'vehicle_type' => '4w'],
            ['duration_hours' => 6, 'rate' => 40, 'vehicle_type' => '4w'],
            ['duration_hours' => 12, 'rate' => 60, 'vehicle_type' => '4w'],
            ['duration_hours' => 24, 'rate' => 80, 'vehicle_type' => '4w'],
        ];
        foreach ($defaults as $t) {
            Tariff::firstOrCreate($t);
        }

        // Seed mock data
        $this->call(MockDataSeeder::class);
    }
}
