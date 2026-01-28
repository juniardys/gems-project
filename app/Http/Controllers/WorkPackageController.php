<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreWorkPackageRequest;
use App\Http\Requests\UpdateWorkPackageRequest;
use App\Models\Project;
use App\Models\WorkPackage;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WorkPackageController extends Controller
{
    public function index()
    {
        $workPackages = WorkPackage::with('project')->get();

        return Inertia::render('work-packages/index', [
            'workPackages' => $workPackages
        ]);
    }

    public function store(StoreWorkPackageRequest $request)
    {
        $project = Project::where('project_code', $request->project_code)->first();

        WorkPackage::create([
            'project_id' => $project->id,
            'wp_code' => $request->wp_code,
            'wp_name' => $request->wp_name,
            'discipline_code' => $request->discipline_code,
        ]);

        return back()->with('toast_success', 'Work package berhasil ditambahkan!');
    }

    public function update(UpdateWorkPackageRequest $request, WorkPackage $workPackage)
    {
        $project = Project::where('project_code', $request->project_code)->first();

        $workPackage->update([
            'project_id' => $project->id,
            'wp_code' => $request->wp_code,
            'wp_name' => $request->wp_name,
            'discipline_code' => $request->discipline_code,
        ]);

        return back()->with('toast_success', 'Work package berhasil diperbarui!');
    }

    public function destroy(WorkPackage $workPackage)
    {
        $workPackage->delete();
        return back()->with('toast_success', 'Work package berhasil dihapus!');
    }
}
