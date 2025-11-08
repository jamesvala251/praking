<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index()
    {
        return Setting::first();
    }

    public function update(Request $request)
    {
        $data = $request->validate([
            'gstin' => 'nullable|string',
            'company_name' => 'nullable|string',
            'header_text' => 'nullable|string',
            'footer_text' => 'nullable|string',
        ]);
        $model = Setting::first();
        if (!$model) {
            $model = Setting::create($data);
        } else {
            $model->update($data);
        }
        return $model;
    }
}
