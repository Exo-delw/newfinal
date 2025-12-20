<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 
        'slug', 
        'short_description', 
        'content', 
        'icon' // Admin will paste a Lucide icon name (e.g., "Truck") or we handle URL later
    ];

    // This makes the route model binding use 'slug' instead of 'id'
    // Example: /api/services/global-logistics instead of /api/services/5
    public function getRouteKeyName()
    {
        return 'slug';
    }
}