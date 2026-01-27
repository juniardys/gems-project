<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class WorkPackageController extends Controller
{
    public function index()
    {
        return Inertia::render('work-packages/index', [
            'workPackages' => [
                ['id' => 1, 'project_code' => 'PRJ-001', 'code' => 'WP-001', 'name' => 'Site Clearing', 'discipline' => 'Civil'],
                ['id' => 2, 'project_code' => 'PRJ-001', 'code' => 'WP-002', 'name' => 'Foundation Works', 'discipline' => 'Civil'],
                ['id' => 3, 'project_code' => 'PRJ-002', 'code' => 'WP-003', 'name' => 'Electrical Cabling', 'discipline' => 'Electrical'],
            ]
        ]);
    }
}
