<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = [
        'gstin',
        'company_name',
        'header_text',
        'footer_text',
    ];
}
