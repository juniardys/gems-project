<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index()
    {
        $projects = Project::all();

        return Inertia::render('projects/index', [
            'projects' => $projects
        ]);
    }

    public function store(StoreProjectRequest $request)
    {
        Project::create([
            'project_code' => $request->project_code,
            'project_name' => $request->project_name,
        ]);

        return back()->with('toast_success', 'Proyek berhasil dibuat!');
    }

    public function update(UpdateProjectRequest $request, Project $project)
    {
        $project->update([
            'project_code' => $request->project_code,
            'project_name' => $request->project_name,
        ]);

        return back()->with('toast_success', 'Proyek berhasil diperbarui!');
    }

    public function destroy(Project $project)
    {
        $project->delete();
        return back()->with('toast_success', 'Proyek berhasil dihapus!');
    }
}
