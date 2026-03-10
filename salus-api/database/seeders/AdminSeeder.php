<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@salustrustng.com'],
            [
                'name' => 'Salus Admin',
                'password' => Hash::make('SalusTrust@2024'),
            ]
        );
    }
}
