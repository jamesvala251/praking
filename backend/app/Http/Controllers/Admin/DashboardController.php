<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Ticket;
use App\Models\Shift;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        return [
            'total_tickets' => Ticket::count(),
            'revenue' => Ticket::sum('charge'),
            'operators' => User::where('role', 'operator')->count(),
            'open_shifts' => Shift::whereNull('end_time')->count(),
        ];
    }
}
