<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreProgressEntryRequest;
use App\Http\Requests\UpdateProgressEntryRequest;
use App\Models\Boq;
use App\Models\ProgressEntry;
use Inertia\Inertia;

class ProgressEntryController extends Controller
{
    public function index()
    {
        $progresEntries = ProgressEntry::with('boq')->get();

        return Inertia::render('progress-entries/index', [
            'progressEntries' => $progresEntries,
        ]);
    }

    public function store(StoreProgressEntryRequest $request)
    {
        $boq = Boq::where('boq_code', $request->boq_code)->first();

        ProgressEntry::create([
            'boq_id' => $boq->id,
            'progress_date' => $request->progress_date,
            'actual_qty' => $request->actual_qty,
        ]);

        return back()->with('toast_success', 'Progress entry berhasil ditambahkan!');
    }

    public function update(UpdateProgressEntryRequest $request, ProgressEntry $progressEntry)
    {
        $boq = Boq::where('boq_code', $request->boq_code)->first();

        $progressEntry->update([
            'boq_id' => $boq->id,
            'progress_date' => $request->progress_date,
            'actual_qty' => $request->actual_qty,
        ]);

        return back()->with('toast_success', 'Progress entry berhasil diperbarui!');
    }

    public function destroy(ProgressEntry $progressEntry)
    {
        $progressEntry->delete();
        return back()->with('toast_success', 'Progress entry berhasil dihapus!');
    }
}
