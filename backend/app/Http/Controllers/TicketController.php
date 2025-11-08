<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\Tariff;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'vehicle_type' => 'required|in:2w,4w',
            'vehicle_no' => 'nullable|string|max:20',
            'shift_id' => 'required|exists:shifts,id',
        ]);
        $ticket = Ticket::create([
            'vehicle_type' => $data['vehicle_type'],
            'vehicle_no' => $data['vehicle_no'] ?? null,
            'ticket_no' => strtoupper('T'.now()->format('ymdHis').rand(100,999)),
            'entry_time' => now(),
            'shift_id' => $data['shift_id'],
            'operator_id' => $request->user()->id,
            'status' => 'open',
        ]);
        return response()->json($ticket, 201);
    }

    public function close(Request $request, $ticketIdentifier)
    {
        try {
            // Support both ID and ticket_no
            if (is_numeric($ticketIdentifier)) {
                $ticketModel = Ticket::findOrFail($ticketIdentifier);
            } else {
                $ticketModel = Ticket::where('ticket_no', $ticketIdentifier)->firstOrFail();
            }
            
            // Check authorization
            try {
                $this->authorize('update', $ticketModel);
            } catch (\Illuminate\Auth\Access\AuthorizationException $e) {
                return response()->json(['message' => 'You are not authorized to close this ticket'], 403);
            }
            
            if ($ticketModel->exit_time) {
                return response()->json(['message' => 'Ticket already closed'], 422);
            }
            
            $ticketModel->exit_time = now();
            
            // Calculate hours between entry and exit
            $entryTime = $ticketModel->entry_time instanceof \Carbon\Carbon 
                ? $ticketModel->entry_time 
                : \Carbon\Carbon::parse($ticketModel->entry_time);
            $exitTime = \Carbon\Carbon::parse($ticketModel->exit_time);
            $hours = max(1, $entryTime->diffInHours($exitTime));
            
            // Find appropriate tariff
            $tariff = Tariff::where('vehicle_type', $ticketModel->vehicle_type)
                ->orderBy('duration_hours')
                ->get()
                ->firstWhere(function ($t) use ($hours) {
                    return $hours <= $t->duration_hours;
                });
            
            if (!$tariff) {
                // Get the highest duration tariff as fallback
                $tariff = Tariff::where('vehicle_type', $ticketModel->vehicle_type)
                    ->orderByDesc('duration_hours')
                    ->first();
            }
            
            $ticketModel->charge = $tariff ? $tariff->rate : 0;
            $ticketModel->status = 'closed';
            $ticketModel->save();
            
            // Load relationships for response
            $ticketModel->load(['operator', 'shift']);
            
            return response()->json($ticketModel);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['message' => 'Ticket not found'], 404);
        } catch (\Illuminate\Auth\Access\AuthorizationException $e) {
            return response()->json(['message' => 'You are not authorized to close this ticket'], 403);
        } catch (\Exception $e) {
            \Log::error('Error closing ticket: ' . $e->getMessage(), [
                'ticket' => $ticketIdentifier,
                'exception' => get_class($e),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'message' => 'An error occurred while closing the ticket',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function index(Request $request)
    {
        $query = Ticket::with(['operator', 'shift']);
        
        if ($request->has('date')) {
            $query->whereDate('entry_time', $request->date);
        }
        
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }
        
        if ($request->has('vehicle_type')) {
            $query->where('vehicle_type', $request->vehicle_type);
        }
        
        $tickets = $query->orderByDesc('entry_time')->paginate(50);
        return response()->json($tickets);
    }

    public function show(Ticket $ticket)
    {
        $ticket->load(['operator', 'shift', 'location']);
        return response()->json($ticket);
    }

    public function daily(Request $request)
    {
        $date = $request->query('date', now()->toDateString());
        $tickets = Ticket::with('operator')
            ->whereDate('entry_time', $date)
            ->get();
        return response()->json([
            'total_tickets' => $tickets->count(),
            'total_amount' => $tickets->sum('charge'),
            'tickets' => $tickets,
        ]);
    }
}
