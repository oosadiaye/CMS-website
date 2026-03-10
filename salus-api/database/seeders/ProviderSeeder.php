<?php

namespace Database\Seeders;

use App\Models\Provider;
use Illuminate\Database\Seeder;

class ProviderSeeder extends Seeder
{
    public function run(): void
    {
        $providers = [
            ['name' => 'St. Nicholas Hospital',              'type' => 'Hospital', 'specialty' => 'General & Emergency Medicine',      'address' => '57 Campbell Street, Lagos Island, Lagos',            'state' => 'Lagos', 'phone' => '+234 1 460 2349',   'hours' => 'Open 24/7',          'sort_order' => 1],
            ['name' => 'Reddington Hospital',                'type' => 'Hospital', 'specialty' => 'Cardiology & Internal Medicine',    'address' => '12 Idowu Martins Street, Victoria Island, Lagos',    'state' => 'Lagos', 'phone' => '+234 1 271 0479',   'hours' => 'Open 24/7',          'sort_order' => 2],
            ['name' => 'EKO Hospital',                       'type' => 'Hospital', 'specialty' => 'Surgery & Emergency Care',          'address' => '31 Mobolaji Bank Anthony Way, Ikeja, Lagos',         'state' => 'Lagos', 'phone' => '+234 1 291 6700',   'hours' => 'Open 24/7',          'sort_order' => 3],
            ['name' => 'Lagoon Hospital',                    'type' => 'Hospital', 'specialty' => 'Pediatrics & Obstetrics',           'address' => '9 Ireti Drive, Ikoyi, Lagos',                        'state' => 'Lagos', 'phone' => '+234 1 271 4871',   'hours' => 'Open 24/7',          'sort_order' => 4],
            ['name' => 'Sacred Heart Hospital',              'type' => 'Hospital', 'specialty' => 'General Medicine & Maternity',      'address' => '4 Aroloya Street, Lagos Island, Lagos',              'state' => 'Lagos', 'phone' => '+234 803 345 6712', 'hours' => 'Open 24/7',          'sort_order' => 5],
            ['name' => 'Olive Branch Clinic',                'type' => 'Clinic',   'specialty' => 'Primary Care & Pediatrics',         'address' => '18 Admiralty Way, Lekki Phase 1, Lagos',             'state' => 'Lagos', 'phone' => '+234 812 445 9023', 'hours' => '8:00 AM – 6:00 PM',  'sort_order' => 6],
            ['name' => 'Lifecare Family Clinic',             'type' => 'Clinic',   'specialty' => 'Family Medicine & Wellness',        'address' => '5 Allen Avenue, Ikeja, Lagos',                       'state' => 'Lagos', 'phone' => '+234 809 721 3300', 'hours' => '8:00 AM – 7:00 PM',  'sort_order' => 7],
            ['name' => 'Crystal Specialist Clinic',          'type' => 'Clinic',   'specialty' => 'Dental & Ophthalmology',            'address' => '22 Toyin Street, Ikeja, Lagos',                      'state' => 'Lagos', 'phone' => '+234 814 330 5567', 'hours' => '9:00 AM – 5:00 PM',  'sort_order' => 8],
            ['name' => 'Mainland Specialist Clinic',         'type' => 'Clinic',   'specialty' => 'Dermatology & General Practice',    'address' => '47 Herbert Macaulay Way, Yaba, Lagos',               'state' => 'Lagos', 'phone' => '+234 805 612 3344', 'hours' => '8:00 AM – 6:00 PM',  'sort_order' => 9],
            ['name' => 'HealthPlus Pharmacy',                'type' => 'Pharmacy', 'specialty' => 'Retail Pharmacy & Vaccines',        'address' => 'The Palms Shopping Mall, Lekki, Lagos',              'state' => 'Lagos', 'phone' => '+234 1 460 1179',   'hours' => '9:00 AM – 9:00 PM',  'sort_order' => 10],
            ['name' => 'MedPlus Pharmacy',                   'type' => 'Pharmacy', 'specialty' => 'Retail Pharmacy & Health Products', 'address' => '14 Awolowo Road, Ikoyi, Lagos',                      'state' => 'Lagos', 'phone' => '+234 1 271 0033',   'hours' => '8:00 AM – 8:00 PM',  'sort_order' => 11],
            ['name' => 'Alpha Pharmacy',                     'type' => 'Pharmacy', 'specialty' => 'Compounding & Retail Pharmacy',     'address' => '3 Broad Street, Lagos Island, Lagos',                'state' => 'Lagos', 'phone' => '+234 803 455 1100', 'hours' => '8:30 AM – 7:00 PM',  'sort_order' => 12],
            ['name' => 'Babcock University Teaching Hospital','type' => 'Hospital', 'specialty' => 'General & Specialist Care',         'address' => 'Ilishan-Remo, Ogun State',                           'state' => 'Ogun',  'phone' => '+234 803 450 2910', 'hours' => 'Open 24/7',          'sort_order' => 13],
            ['name' => 'Federal Medical Centre Abeokuta',    'type' => 'Hospital', 'specialty' => 'General Medicine & Surgery',        'address' => 'Idi-Aba, Abeokuta, Ogun State',                      'state' => 'Ogun',  'phone' => '+234 803 391 7720', 'hours' => 'Open 24/7',          'sort_order' => 14],
            ['name' => 'Vine Branch Medical Centre',         'type' => 'Clinic',   'specialty' => 'Primary Care & Diagnostics',        'address' => '10 Ring Road, Ibadan, Oyo State',                    'state' => 'Oyo',   'phone' => '+234 811 234 5678', 'hours' => '8:00 AM – 6:00 PM',  'sort_order' => 15],
            ['name' => 'Jokof Pharmacy',                     'type' => 'Pharmacy', 'specialty' => 'Retail Pharmacy & Supplies',        'address' => '8 MKO Abiola Way, Abeokuta, Ogun State',             'state' => 'Ogun',  'phone' => '+234 806 789 4455', 'hours' => '8:00 AM – 7:00 PM',  'sort_order' => 16],
        ];

        foreach ($providers as $provider) {
            Provider::create($provider);
        }
    }
}
