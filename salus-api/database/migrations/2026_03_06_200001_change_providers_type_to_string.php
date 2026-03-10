<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Change enum to varchar directly via raw SQL (most reliable across MySQL versions)
        DB::statement("ALTER TABLE providers MODIFY COLUMN type VARCHAR(100) NOT NULL");
    }

    public function down(): void
    {
        DB::statement("ALTER TABLE providers MODIFY COLUMN type ENUM('Hospital','Clinic','Pharmacy') NOT NULL");
    }
};
