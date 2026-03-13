<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SuperAdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@nimtimlogistics.com'],
            [
                'name' => 'Super Admin',
                'password' => Hash::make('NimtimAdmin2024!'),
                'role' => 'super_admin',
            ]
        );

        // Seed default site settings
        $defaults = [
            'hero_heading' => 'Ship Anywhere in the World from',
            'hero_highlight' => 'Nigeria',
            'hero_subtitle' => 'Reliable international logistics for businesses and individuals. Door-to-door delivery, customs clearance, and real-time tracking across 150+ countries.',
            'hero_cta_primary' => 'Get a Free Quote',
            'hero_cta_secondary' => 'Track Your Shipment',
            'hero_background_image' => 'https://images.unsplash.com/photo-1559297434-fae8a1916a79?w=1920&q=80',
            'address' => '4, Aremu Lawal Street, OFF Funsho Owoyemi, Jankara, Ahmadiya, Ojokoro, Lagos, Nigeria',
            'phones' => json_encode(['+2348060757237', '+2348154702424']),
            'email' => 'info@nimtimlogistics.com',
            'business_hours' => 'Mon – Fri: 8:00 AM – 6:00 PM (WAT)',
            'social_facebook' => '#',
            'social_twitter' => '#',
            'social_instagram' => 'https://www.instagram.com/nimtimgloballogistics/',
            'social_linkedin' => '#',
            'cta_heading' => 'Ready to Ship? Let\'s Get Started.',
            'cta_subtitle' => 'Whether you\'re shipping a single parcel or managing commercial freight, our team is ready to help. Get a free quote today.',
            'stats' => json_encode([
                ['target' => 15000, 'suffix' => '+', 'decimals' => 0, 'label' => 'Shipments Delivered'],
                ['target' => 150, 'suffix' => '+', 'decimals' => 0, 'label' => 'Countries Reached'],
                ['target' => 8, 'suffix' => '+', 'decimals' => 0, 'label' => 'Years of Experience'],
                ['target' => 99.2, 'suffix' => '%', 'decimals' => 1, 'label' => 'On-Time Delivery'],
            ]),
        ];

        foreach ($defaults as $key => $value) {
            SiteSetting::updateOrCreate(['key' => $key], ['value' => $value]);
        }
    }
}
