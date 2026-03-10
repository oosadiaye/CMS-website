<?php

namespace Database\Seeders;

use App\Models\TeamMember;
use Illuminate\Database\Seeder;

class TeamMemberSeeder extends Seeder
{
    public function run(): void
    {
        $members = [
            ['name' => 'Dr. Anthony Idigbe (SAN)', 'role' => 'Chairman',               'category' => 'board',      'sort_order' => 1],
            ['name' => 'Chief. Jerry Chukwueke',    'role' => 'Board Member',            'category' => 'board',      'sort_order' => 2],
            ['name' => 'Godwin Ukel',               'role' => 'Board Member',            'category' => 'board',      'sort_order' => 3],
            ['name' => 'Peter Amangbo',             'role' => 'Board Member',            'category' => 'board',      'sort_order' => 4],
            ['name' => 'Tochukwu Chigbo',           'role' => 'MD/CEO',                  'category' => 'board',      'sort_order' => 5],
            ['name' => 'Tochukwu Chigbo',           'role' => 'MD/CEO',                  'category' => 'management', 'sort_order' => 1],
            ['name' => 'Jubril Felix Balogun',      'role' => 'CFO',                     'category' => 'management', 'sort_order' => 2],
            ['name' => 'Micheal Madagua',           'role' => 'Head of Human Resources', 'category' => 'management', 'sort_order' => 3],
            ['name' => 'Aizehi A. Ukhureigbe',     'role' => 'Head of Risk/Underwriting','category' => 'management', 'sort_order' => 4],
            ['name' => 'Adenike Adekogbe',          'role' => 'Team Lead, Marketing',    'category' => 'management', 'sort_order' => 5],
            ['name' => 'Eniola Agbodun',            'role' => 'Head of Claims',          'category' => 'management', 'sort_order' => 6],
        ];

        foreach ($members as $member) {
            TeamMember::create($member);
        }
    }
}
