<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'title', 'description', 'icon', 'features', 'image_url', 'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'features' => 'array',
        ];
    }
}
