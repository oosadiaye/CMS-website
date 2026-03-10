<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Provider extends Model
{
    protected $fillable = ['name', 'type', 'specialty', 'address', 'state', 'phone', 'hours', 'in_network', 'sort_order'];

    protected $casts = [
        'in_network' => 'boolean',
    ];
}
