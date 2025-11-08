<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Location;
use App\Models\Shift;
use App\Models\Ticket;
use App\Models\Tariff;
use App\Models\Setting;
use Carbon\Carbon;

class MockDataSeeder extends Seeder
{
    public function run(): void
    {
        $location = Location::firstOrCreate(['name' => 'Rajkot Railway Junction']);

        // Create additional operators
        $operators = [
            ['name' => 'Rajesh Kumar', 'email' => 'rajesh@parking.local', 'role' => 'operator'],
            ['name' => 'Priya Sharma', 'email' => 'priya@parking.local', 'role' => 'operator'],
            ['name' => 'Amit Patel', 'email' => 'amit@parking.local', 'role' => 'operator'],
            ['name' => 'Suresh Mehta', 'email' => 'suresh@parking.local', 'role' => 'operator'],
            ['name' => 'Kavita Desai', 'email' => 'kavita@parking.local', 'role' => 'operator'],
            ['name' => 'Vikram Singh', 'email' => 'vikram@parking.local', 'role' => 'operator'],
            ['name' => 'Neha Joshi', 'email' => 'neha@parking.local', 'role' => 'operator'],
            ['name' => 'Rahul Shah', 'email' => 'rahul@parking.local', 'role' => 'operator'],
        ];

        foreach ($operators as $op) {
            User::firstOrCreate(
                ['email' => $op['email']],
                [
                    'name' => $op['name'],
                    'password' => Hash::make('password'),
                    'role' => $op['role'],
                    'location_id' => $location->id,
                ]
            );
        }

        // Create settings
        Setting::firstOrCreate(
            ['id' => 1],
            [
                'gstin' => '24ABOFM7256K12P',
                'company_name' => 'MADHAV ENTERPRISE',
                'header_text' => 'RAJKOT RAILWAY JUNCTION PARKING',
                'footer_text' => 'HAVE A NICE JOURNEY',
            ]
        );

        // Get operators
        $admin = User::where('email', 'admin@parking.local')->first();
        $operator1 = User::where('email', 'rajesh@parking.local')->first();
        $operator2 = User::where('email', 'priya@parking.local')->first();
        $operator3 = User::where('email', 'amit@parking.local')->first();
        $operator4 = User::where('email', 'suresh@parking.local')->first();
        $operator5 = User::where('email', 'kavita@parking.local')->first();
        $operator6 = User::where('email', 'vikram@parking.local')->first();
        $operator7 = User::where('email', 'neha@parking.local')->first();
        $operator8 = User::where('email', 'rahul@parking.local')->first();

        // Create shifts for today and yesterday
        $today = Carbon::today();
        $yesterday = Carbon::yesterday();
        
        // Morning shift (8 AM - 2 PM) - Today
        $shift1 = Shift::create([
            'operator_id' => $operator1->id,
            'start_time' => $today->copy()->setTime(8, 0),
            'end_time' => $today->copy()->setTime(14, 0),
            'total_amount' => 0,
        ]);

        // Afternoon shift (2 PM - 8 PM) - Today
        $shift2 = Shift::create([
            'operator_id' => $operator2->id,
            'start_time' => $today->copy()->setTime(14, 0),
            'end_time' => null, // Still active
            'total_amount' => 0,
        ]);

        // Night shift (8 PM - 2 AM) - Yesterday (ended today)
        $shift3 = Shift::create([
            'operator_id' => $operator3->id,
            'start_time' => $yesterday->copy()->setTime(20, 0),
            'end_time' => $today->copy()->setTime(2, 0),
            'total_amount' => 0,
        ]);

        // Morning shift - Yesterday
        $shift4 = Shift::create([
            'operator_id' => $operator4->id,
            'start_time' => $yesterday->copy()->setTime(8, 0),
            'end_time' => $yesterday->copy()->setTime(14, 0),
            'total_amount' => 0,
        ]);

        // Afternoon shift - Yesterday
        $shift5 = Shift::create([
            'operator_id' => $operator5->id,
            'start_time' => $yesterday->copy()->setTime(14, 0),
            'end_time' => $yesterday->copy()->setTime(20, 0),
            'total_amount' => 0,
        ]);

        // Morning shift - Today (different operator)
        $shift6 = Shift::create([
            'operator_id' => $operator6->id,
            'start_time' => $today->copy()->setTime(6, 0),
            'end_time' => $today->copy()->setTime(12, 0),
            'total_amount' => 0,
        ]);

        // Afternoon shift - Today (different operator)
        $shift7 = Shift::create([
            'operator_id' => $operator7->id,
            'start_time' => $today->copy()->setTime(12, 0),
            'end_time' => $today->copy()->setTime(18, 0),
            'total_amount' => 0,
        ]);

        // Evening shift - Today (active)
        $shift8 = Shift::create([
            'operator_id' => $operator8->id,
            'start_time' => $today->copy()->setTime(18, 0),
            'end_time' => null, // Still active
            'total_amount' => 0,
        ]);

        // Create tickets for shift 1 (closed)
        $tickets1 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-AB-1234', 'entry_h' => 8, 'entry_m' => 15, 'exit_h' => 10, 'exit_m' => 30, 'charge' => 15],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-CD-5678', 'entry_h' => 8, 'entry_m' => 45, 'exit_h' => 12, 'exit_m' => 0, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-EF-9012', 'entry_h' => 9, 'entry_m' => 0, 'exit_h' => 11, 'exit_m' => 30, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => null, 'entry_h' => 9, 'entry_m' => 30, 'exit_h' => 13, 'exit_m' => 45, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-GH-3456', 'entry_h' => 10, 'entry_m' => 0, 'exit_h' => 13, 'exit_m' => 0, 'charge' => 40],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-IJ-7890', 'entry_h' => 10, 'entry_m' => 30, 'exit_h' => 12, 'exit_m' => 45, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-KL-2468', 'entry_h' => 11, 'entry_m' => 0, 'exit_h' => 13, 'exit_m' => 30, 'charge' => 40],
        ];

        foreach ($tickets1 as $t) {
            $entryTime = $today->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $today->copy()->setTime($t['exit_h'], $t['exit_m']);
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift1->id,
                'operator_id' => $operator1->id,
                'location_id' => $location->id,
                'status' => 'closed',
            ]);
        }

        // Create tickets for shift 2 (some closed, some open)
        $tickets2 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-MN-1357', 'entry_h' => 14, 'entry_m' => 15, 'exit_h' => 16, 'exit_m' => 30, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-OP-2468', 'entry_h' => 14, 'entry_m' => 45, 'exit_h' => 17, 'exit_m' => 0, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-QR-3691', 'entry_h' => 15, 'entry_m' => 30, 'exit_h' => null, 'exit_m' => null, 'charge' => null],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-ST-4826', 'entry_h' => 16, 'entry_m' => 0, 'exit_h' => null, 'exit_m' => null, 'charge' => null],
            ['vehicle_type' => '2w', 'vehicle_no' => null, 'entry_h' => 16, 'entry_m' => 30, 'exit_h' => null, 'exit_m' => null, 'charge' => null],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-UV-5927', 'entry_h' => 17, 'entry_m' => 0, 'exit_h' => 19, 'exit_m' => 30, 'charge' => 20],
        ];

        foreach ($tickets2 as $t) {
            $entryTime = $today->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $t['exit_h'] ? $today->copy()->setTime($t['exit_h'], $t['exit_m']) : null;
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift2->id,
                'operator_id' => $operator2->id,
                'location_id' => $location->id,
                'status' => $exitTime ? 'closed' : 'open',
            ]);
        }

        // Create tickets for shift 3 (night shift - yesterday)
        $tickets3 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-WX-1111', 'entry_h' => 20, 'entry_m' => 30, 'exit_h' => 22, 'exit_m' => 0, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-YZ-2222', 'entry_h' => 21, 'entry_m' => 0, 'exit_h' => 23, 'exit_m' => 30, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-AA-3333', 'entry_h' => 22, 'entry_m' => 15, 'exit_h' => 0, 'exit_m' => 30, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-BB-4444', 'entry_h' => 23, 'entry_m' => 0, 'exit_h' => 1, 'exit_m' => 30, 'charge' => 40],
        ];

        foreach ($tickets3 as $t) {
            $entryTime = $yesterday->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $t['exit_h'] < 12 ? $today->copy()->setTime($t['exit_h'], $t['exit_m']) : $yesterday->copy()->setTime($t['exit_h'], $t['exit_m']);
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift3->id,
                'operator_id' => $operator3->id,
                'location_id' => $location->id,
                'status' => 'closed',
            ]);
        }

        // Create tickets for shift 4 (yesterday morning)
        $tickets4 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-CC-5555', 'entry_h' => 8, 'entry_m' => 30, 'exit_h' => 10, 'exit_m' => 0, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-DD-6666', 'entry_h' => 9, 'entry_m' => 15, 'exit_h' => 11, 'exit_m' => 45, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-EE-7777', 'entry_h' => 10, 'entry_m' => 0, 'exit_h' => 12, 'exit_m' => 30, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-FF-8888', 'entry_h' => 11, 'entry_m' => 30, 'exit_h' => 13, 'exit_m' => 0, 'charge' => 40],
        ];

        foreach ($tickets4 as $t) {
            $entryTime = $yesterday->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $yesterday->copy()->setTime($t['exit_h'], $t['exit_m']);
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift4->id,
                'operator_id' => $operator4->id,
                'location_id' => $location->id,
                'status' => 'closed',
            ]);
        }

        // Create tickets for shift 5 (yesterday afternoon)
        $tickets5 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-GG-9999', 'entry_h' => 14, 'entry_m' => 15, 'exit_h' => 16, 'exit_m' => 0, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-HH-0000', 'entry_h' => 15, 'entry_m' => 0, 'exit_h' => 17, 'exit_m' => 30, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-II-1111', 'entry_h' => 16, 'entry_m' => 30, 'exit_h' => 18, 'exit_m' => 45, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-JJ-2222', 'entry_h' => 17, 'entry_m' => 0, 'exit_h' => 19, 'exit_m' => 0, 'charge' => 40],
        ];

        foreach ($tickets5 as $t) {
            $entryTime = $yesterday->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $yesterday->copy()->setTime($t['exit_h'], $t['exit_m']);
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift5->id,
                'operator_id' => $operator5->id,
                'location_id' => $location->id,
                'status' => 'closed',
            ]);
        }

        // Create tickets for shift 6 (today early morning)
        $tickets6 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-KK-3333', 'entry_h' => 6, 'entry_m' => 30, 'exit_h' => 8, 'exit_m' => 0, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-LL-4444', 'entry_h' => 7, 'entry_m' => 0, 'exit_h' => 9, 'exit_m' => 30, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-MM-5555', 'entry_h' => 8, 'entry_m' => 15, 'exit_h' => 10, 'exit_m' => 45, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-NN-6666', 'entry_h' => 9, 'entry_m' => 0, 'exit_h' => 11, 'exit_m' => 0, 'charge' => 40],
        ];

        foreach ($tickets6 as $t) {
            $entryTime = $today->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $today->copy()->setTime($t['exit_h'], $t['exit_m']);
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift6->id,
                'operator_id' => $operator6->id,
                'location_id' => $location->id,
                'status' => 'closed',
            ]);
        }

        // Create tickets for shift 7 (today afternoon)
        $tickets7 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-OO-7777', 'entry_h' => 12, 'entry_m' => 30, 'exit_h' => 14, 'exit_m' => 0, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-PP-8888', 'entry_h' => 13, 'entry_m' => 0, 'exit_h' => 15, 'exit_m' => 30, 'charge' => 30],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-QQ-9999', 'entry_h' => 14, 'entry_m' => 15, 'exit_h' => 16, 'exit_m' => 45, 'charge' => 20],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-RR-0000', 'entry_h' => 15, 'entry_m' => 0, 'exit_h' => 17, 'exit_m' => 0, 'charge' => 40],
        ];

        foreach ($tickets7 as $t) {
            $entryTime = $today->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $today->copy()->setTime($t['exit_h'], $t['exit_m']);
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift7->id,
                'operator_id' => $operator7->id,
                'location_id' => $location->id,
                'status' => 'closed',
            ]);
        }

        // Create tickets for shift 8 (today evening - some open)
        $tickets8 = [
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-SS-1111', 'entry_h' => 18, 'entry_m' => 30, 'exit_h' => 20, 'exit_m' => 0, 'charge' => 15],
            ['vehicle_type' => '4w', 'vehicle_no' => 'GJ-03-TT-2222', 'entry_h' => 19, 'entry_m' => 0, 'exit_h' => null, 'exit_m' => null, 'charge' => null],
            ['vehicle_type' => '2w', 'vehicle_no' => 'GJ-03-UU-3333', 'entry_h' => 19, 'entry_m' => 30, 'exit_h' => null, 'exit_m' => null, 'charge' => null],
        ];

        foreach ($tickets8 as $t) {
            $entryTime = $today->copy()->setTime($t['entry_h'], $t['entry_m']);
            $exitTime = $t['exit_h'] ? $today->copy()->setTime($t['exit_h'], $t['exit_m']) : null;
            
            Ticket::create([
                'vehicle_type' => $t['vehicle_type'],
                'vehicle_no' => $t['vehicle_no'],
                'ticket_no' => 'T' . $entryTime->format('ymdHis') . rand(100, 999),
                'entry_time' => $entryTime,
                'exit_time' => $exitTime,
                'charge' => $t['charge'],
                'shift_id' => $shift8->id,
                'operator_id' => $operator8->id,
                'location_id' => $location->id,
                'status' => $exitTime ? 'closed' : 'open',
            ]);
        }

        // Update shift totals
        $shifts = [$shift1, $shift2, $shift3, $shift4, $shift5, $shift6, $shift7, $shift8];
        foreach ($shifts as $shift) {
            $shift->total_amount = $shift->tickets()->whereNotNull('charge')->sum('charge');
            $shift->save();
        }

        $this->command->info('Mock data seeded successfully!');
        $this->command->info('Created:');
        $this->command->info('- 8 operators');
        $this->command->info('- 8 shifts');
        $this->command->info('- ' . Ticket::count() . ' tickets');
    }
}

