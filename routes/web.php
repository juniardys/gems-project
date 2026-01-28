<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('dashboard', function () {
    return Inertia::render('dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('projects', \App\Http\Controllers\ProjectController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('work-packages', \App\Http\Controllers\WorkPackageController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('boqs', \App\Http\Controllers\BoqController::class)->only(['index', 'store', 'update', 'destroy']);
    Route::resource('progress-entries', \App\Http\Controllers\ProgressEntryController::class)->only(['index', 'store', 'update', 'destroy']);
});

require __DIR__.'/settings.php';
