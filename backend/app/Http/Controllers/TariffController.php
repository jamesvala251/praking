<?php

namespace App\Http\Controllers;

use App\Models\Tariff;
use Illuminate\Http\Request;

class TariffController extends Controller
{
    public function index()
    {
        return Tariff::orderBy('vehicle_type')->orderBy('duration_hours')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'duration_hours' => 'required|integer|min:1',
            'rate' => 'required|numeric|min:0',
            'vehicle_type' => 'required|in:2w,4w',
        ]);
        return Tariff::create($data);
    }

    public function show(Tariff $tariff)
    {
        return $tariff;
    }

    public function update(Request $request, Tariff $tariff)
    {
        $data = $request->validate([
            'duration_hours' => 'integer|min:1',
            'rate' => 'numeric|min:0',
            'vehicle_type' => 'in:2w,4w',
        ]);
        $tariff->update($data);
        return $tariff;
    }

    public function destroy(Tariff $tariff)
    {
        $tariff->delete();
        return response()->noContent();
    }
}
