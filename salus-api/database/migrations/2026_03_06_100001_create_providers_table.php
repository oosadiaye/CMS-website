<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('providers', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('type', ['Hospital', 'Clinic', 'Pharmacy']);
            $table->string('specialty');
            $table->string('address', 500);
            $table->string('state', 100);
            $table->string('phone', 30);
            $table->string('hours', 100);
            $table->boolean('in_network')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();

            $table->index('type');
            $table->index('state');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('providers');
    }
};
