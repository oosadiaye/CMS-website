<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ProviderType extends Model
{
    protected $fillable = ['name', 'slug'];

    protected static function booted()
    {
        static::creating(function ($providerType) {
            $providerType->slug = Str::slug($providerType->name);
        });

        static::updating(function ($providerType) {
            if ($providerType->isDirty('name')) {
                $providerType->slug = Str::slug($providerType->name);
            }
        });
    }

    public function providers()
    {
        return $this->hasMany(Provider::class, 'type', 'name');
    }
}
