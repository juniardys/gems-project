<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBoqRequest;
use App\Http\Requests\UpdateBoqRequest;
use App\Models\Boq;
use App\Models\WorkPackage;
use Inertia\Inertia;

class BoqController extends Controller
{
    public function index()
    {
        $boqs = Boq::with('workPackage')->get();

        return Inertia::render('boqs/index', [
            'boqs' => $boqs,
        ]);
    }

    public function store(StoreBoqRequest $request)
    {
        $workPackage = WorkPackage::where('wp_code', $request->wp_code)->first();

        Boq::create([
            'work_package_id' => $workPackage->id,
            'boq_code' => $request->boq_code,
            'description' => $request->description,
            'uom' => $request->uom,
            'budget_qty' => $request->budget_qty,
            'unit_rate' => $request->unit_rate,
        ]);

        return back()->with('toast_success', 'BoQ berhasil dibuat!');
    }

    public function update(UpdateBoqRequest $request, Boq $boq)
    {
        $workPackage = WorkPackage::where('wp_code', $request->wp_code)->first();

        $boq->update([
            'work_package_id' => $workPackage->id,
            'boq_code' => $request->boq_code,
            'description' => $request->description,
            'uom' => $request->uom,
            'budget_qty' => $request->budget_qty,
            'unit_rate' => $request->unit_rate,
        ]);

        return back()->with('toast_success', 'BoQ berhasil diperbarui!');

    }

    public function destroy(Boq $boq)
    {
        $boq->delete();
        return back()->with('toast_success', 'BoQ berhasil dihapus!');
    }
}
