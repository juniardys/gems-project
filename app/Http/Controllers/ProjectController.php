<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {
        return Inertia::render('projects/index', [
            'projects' => [
                ['id' => 1, 'code' => 'PRJ-001', 'name' => 'Alpha Tower Construction'],
                ['id' => 2, 'code' => 'PRJ-002', 'name' => 'Beta Bridge Reparation'],
                ['id' => 3, 'code' => 'PRJ-003', 'name' => 'Gamma Road Expansion'],
            ]
        ]);
    }
}
