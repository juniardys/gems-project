<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class BoqController extends Controller
{
    public function index()
    {
        return Inertia::render('boqs/index', [
            'boqs' => [
                [
                    'id' => 1, 
                    'work_package_code' => 'WP-001', 
                    'code' => 'BOQ-001', 
                    'description' => 'Excavation of soil including disposal', 
                    'uom' => 'm3', 
                    'budget_qty' => 500, 
                    'unit_rate' => 150000
                ],
                [
                    'id' => 2, 
                    'work_package_code' => 'WP-001', 
                    'code' => 'BOQ-002', 
                    'description' => 'Backfilling with selected material', 
                    'uom' => 'm3', 
                    'budget_qty' => 200, 
                    'unit_rate' => 120000
                ],
                [
                    'id' => 3, 
                    'work_package_code' => 'WP-002', 
                    'code' => 'BOQ-003', 
                    'description' => 'Concrete Grade 30 for Foundation', 
                    'uom' => 'm3', 
                    'budget_qty' => 150, 
                    'unit_rate' => 1200000
                ],
            ]
        ]);
    }
}
