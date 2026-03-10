<?php

namespace Database\Seeders;

use App\Models\ProviderType;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProviderTypeSeeder extends Seeder
{
    public function run(): void
    {
        $types = ['Hospital', 'Clinic', 'Pharmacy'];

        foreach ($types as $name) {
            ProviderType::firstOrCreate(
                ['name' => $name],
                ['slug' => Str::slug($name)]
            );
        }
    }
}
