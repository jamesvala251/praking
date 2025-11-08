<?php

namespace App\Http\Controllers;

use App\Models\Shift;
use Illuminate\Http\Request;

class ShiftController extends Controller
{
    public function start(Request $request)
    {
        // Check if operator already has an active shift
        $activeShift = Shift::where('operator_id', $request->user()->id)
            ->whereNull('end_time')
            ->first();
        
        if ($activeShift) {
            return response()->json($activeShift);
        }
        
        // Create new shift if no active shift exists
        $shift = Shift::create([
            'operator_id' => $request->user()->id,
            'start_time' => now(),
        ]);
        return response()->json($shift);
    }

    public function end(Request $request)
    {
        $request->validate(['shift_id' => 'required|exists:shifts,id']);
        $shift = Shift::where('id', $request->shift_id)
            ->where('operator_id', $request->user()->id)
            ->firstOrFail();
        $shift->end_time = now();
        $shift->total_amount = $shift->tickets()->sum('charge');
        $shift->save();
        return response()->json($shift);
    }
}
