<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ProgressEntryController extends Controller
{
    public function index()
    {
        return Inertia::render('progress-entries/index', [
            'entries' => [
                ['id' => 1, 'boq_code' => 'BOQ-001', 'date' => '2025-01-10', 'actual_qty' => 50],
                ['id' => 2, 'boq_code' => 'BOQ-001', 'date' => '2025-01-11', 'actual_qty' => 75],
                ['id' => 3, 'boq_code' => 'BOQ-003', 'date' => '2025-01-15', 'actual_qty' => 20],
            ]
        ]);
    }
}
