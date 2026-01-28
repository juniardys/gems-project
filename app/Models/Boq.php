<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Boq extends Model
{
    protected $guarded = [];

    public function workPackage()
    {
        return $this->belongsTo(WorkPackage::class, 'work_package_id', 'id');
    }

    public function progressEntries()
    {
        return $this->hasMany(ProgressEntry::class, 'boq_id', 'id');
    }
}
