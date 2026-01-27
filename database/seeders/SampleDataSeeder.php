<?php

namespace Database\Seeders;

use App\Models\Boq;
use App\Models\ProgressEntry;
use App\Models\Project;
use App\Models\WorkPackage;
use Illuminate\Database\Seeder;

class SampleDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $project = Project::create([
            'project_code' => 'PRJ-001',
            'project_name' => 'Project 1',
        ]);

        $workPackage = WorkPackage::create([
            'project_id' => $project->id,
            'wp_code' => 'WP-CIV-001',
            'wp_name' => 'Civil Work',
            'discipline_code' => 'Civil',
        ]);

        $boq1 = Boq::create([
            'work_package_id' => $workPackage->id,
            'boq_code' => 'BOQ-001',
            'description' => 'Excavation',
            'uom' => 'm3',
            'budget_qty' => 100,
            'unit_rate' => 50,
        ]);

        $boq2 = Boq::create([
            'work_package_id' => $workPackage->id,
            'boq_code' => 'BOQ-002',
            'description' => 'Concrete',
            'uom' => 'm3',
            'budget_qty' => 50,
            'unit_rate' => 200,
        ]);

        ProgressEntry::create([
            'boq_id' => $boq1->id,
            'progress_date' => '2026-01-10',
            'actual_qty' => 40,
        ]);

        ProgressEntry::create([
            'boq_id' => $boq2->id,
            'progress_date' => '2026-01-15',
            'actual_qty' => 10,
        ]);
    }
}
