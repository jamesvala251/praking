<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = [
        'vehicle_type',
        'vehicle_no',
        'ticket_no',
        'entry_time',
        'exit_time',
        'charge',
        'shift_id',
        'operator_id',
        'location_id',
        'status',
    ];

    protected $casts = [
        'entry_time' => 'datetime',
        'exit_time' => 'datetime',
        'charge' => 'decimal:2',
    ];

    public function shift()
    {
        return $this->belongsTo(Shift::class);
    }

    public function operator()
    {
        return $this->belongsTo(User::class, 'operator_id');
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}
