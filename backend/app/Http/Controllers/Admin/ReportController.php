<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Ticket;
use App\Models\Shift;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class ReportController extends Controller
{
    public function collection(Request $request)
    {
        $query = Ticket::with('operator');
        
        // Date range filter
        if ($request->has('start_date')) {
            $query->whereDate('entry_time', '>=', $request->start_date);
        }
        if ($request->has('end_date')) {
            $query->whereDate('entry_time', '<=', $request->end_date);
        }
        
        // Operator filter
        if ($request->has('operator_id')) {
            $query->where('operator_id', $request->operator_id);
        }
        
        // Shift filter
        if ($request->has('shift_id')) {
            $query->where('shift_id', $request->shift_id);
        }
        
        $tickets = $query->where('status', 'closed')->get();
        
        // Group by operator
        $byOperator = $tickets->groupBy('operator_id')->map(function ($group) {
            return [
                'operator' => $group->first()->operator->name ?? 'Unknown',
                'tickets' => $group->count(),
                'amount' => $group->sum('charge'),
            ];
        })->values();
        
        // Group by date
        $byDate = $tickets->groupBy(function ($ticket) {
            return Carbon::parse($ticket->entry_time)->format('Y-m-d');
        })->map(function ($group, $date) {
            return [
                'date' => $date,
                'tickets' => $group->count(),
                'amount' => $group->sum('charge'),
            ];
        })->values()->sortByDesc('date');
        
        // Group by vehicle type
        $byVehicleType = $tickets->groupBy('vehicle_type')->map(function ($group, $type) {
            return [
                'vehicle_type' => $type,
                'tickets' => $group->count(),
                'amount' => $group->sum('charge'),
            ];
        })->values();
        
        return response()->json([
            'summary' => [
                'total_tickets' => $tickets->count(),
                'total_amount' => $tickets->sum('charge'),
                'avg_per_ticket' => $tickets->count() > 0 ? round($tickets->sum('charge') / $tickets->count(), 2) : 0,
            ],
            'by_operator' => $byOperator,
            'by_date' => $byDate,
            'by_vehicle_type' => $byVehicleType,
            'tickets' => $tickets->take(100), // Limit for display
        ]);
    }
    
    public function operators()
    {
        $operators = User::where('role', 'operator')
            ->withCount(['tickets' => function ($query) {
                $query->where('status', 'closed');
            }])
            ->withSum(['tickets' => function ($query) {
                $query->where('status', 'closed');
            }], 'charge')
            ->get();
        
        return response()->json($operators);
    }
    
    public function shifts(Request $request)
    {
        $query = Shift::with('operator');
        
        if ($request->has('start_date')) {
            $query->whereDate('start_time', '>=', $request->start_date);
        }
        if ($request->has('end_date')) {
            $query->whereDate('start_time', '<=', $request->end_date);
        }
        
        $shifts = $query->orderByDesc('start_time')->get();
        
        return response()->json([
            'shifts' => $shifts,
            'summary' => [
                'total_shifts' => $shifts->count(),
                'total_amount' => $shifts->sum('total_amount'),
                'avg_per_shift' => $shifts->count() > 0 ? round($shifts->sum('total_amount') / $shifts->count(), 2) : 0,
            ],
        ]);
    }
}

