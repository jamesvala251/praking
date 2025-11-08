<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\ShiftController;
use App\Http\Controllers\TariffController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Admin\UserController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    // Shifts
    Route::post('/start-shift', [ShiftController::class, 'start']);
    Route::post('/end-shift', [ShiftController::class, 'end']);

    // Tickets
    Route::get('/tickets', [TicketController::class, 'index']);
    Route::post('/tickets', [TicketController::class, 'store']);
    // Exit route must come before show route to avoid route matching conflicts
    Route::put('/tickets/{ticketIdentifier}/exit', [TicketController::class, 'close'])->where('ticketIdentifier', '.*');
    Route::get('/tickets/{ticket}', [TicketController::class, 'show']);
    Route::get('/reports/daily', [TicketController::class, 'daily']);

    // Admin-only routes
    Route::middleware('can:admin-only')->group(function () {
        Route::get('/admin/dashboard', [DashboardController::class, 'index']);
        Route::apiResource('tariffs', TariffController::class);
        Route::get('/settings', [SettingController::class, 'index']);
        Route::put('/settings', [SettingController::class, 'update']);
        Route::apiResource('locations', LocationController::class);
        
        // Reports
        Route::get('/admin/reports/collection', [ReportController::class, 'collection']);
        Route::get('/admin/reports/operators', [ReportController::class, 'operators']);
        Route::get('/admin/reports/shifts', [ReportController::class, 'shifts']);
        
        // Operators/Users Management
        Route::apiResource('operators', UserController::class);
    });
});

