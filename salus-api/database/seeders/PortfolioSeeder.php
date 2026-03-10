<?php

namespace Database\Seeders;

use App\Models\PortfolioItem;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['title' => 'Comprehensive Coverage',  'description' => 'Full-spectrum care for individuals and families.',        'image_url' => 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500&q=80', 'sort_order' => 1],
            ['title' => 'Faith-Based Values',       'description' => 'Care guided by compassion, integrity, and dignity.',      'image_url' => 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=500&q=80', 'sort_order' => 2],
            ['title' => 'Nationwide Network',       'description' => 'Accredited hospitals and providers across Nigeria.',      'image_url' => 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80', 'sort_order' => 3],
            ['title' => 'Family-Centred Care',      'description' => 'Plans designed for every family member.',                 'image_url' => 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=500&q=80', 'sort_order' => 4],
            ['title' => 'Preventive Healthcare',    'description' => 'Screenings and education to keep you healthy.',           'image_url' => 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80', 'sort_order' => 5],
            ['title' => '24/7 Support',             'description' => 'Round-the-clock care when you need it most.',             'image_url' => 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&q=80', 'sort_order' => 6],
        ];

        foreach ($items as $item) {
            PortfolioItem::create($item);
        }
    }
}
