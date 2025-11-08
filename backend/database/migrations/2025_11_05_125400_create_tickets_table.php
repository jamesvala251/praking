<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->enum('vehicle_type', ['2w', '4w']);
            $table->string('vehicle_no')->nullable();
            $table->string('ticket_no')->unique();
            $table->timestamp('entry_time');
            $table->timestamp('exit_time')->nullable();
            $table->decimal('charge', 10, 2)->nullable();
            $table->unsignedBigInteger('shift_id');
            $table->unsignedBigInteger('operator_id');
            $table->unsignedBigInteger('location_id')->nullable();
            $table->string('status')->default('open');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
