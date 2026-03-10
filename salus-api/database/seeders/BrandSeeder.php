<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    public function run(): void
    {
        $brands = [
            ['name' => 'Catholic Archdiocese of Lagos',  'sort_order' => 1],
            ['name' => 'St. Nicholas Hospital',          'sort_order' => 2],
            ['name' => 'Holy Cross Hospital',            'sort_order' => 3],
            ['name' => 'Sacred Heart Medical Centre',    'sort_order' => 4],
            ['name' => 'Our Lady of Apostles',           'sort_order' => 5],
            ['name' => 'Catholic Caritas Foundation',    'sort_order' => 6],
            ['name' => 'Mater Misericordiae Hospital',   'sort_order' => 7],
            ['name' => 'Divine Mercy Clinics',           'sort_order' => 8],
        ];

        foreach ($brands as $brand) {
            Brand::create($brand);
        }
    }
}
