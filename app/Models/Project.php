<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $guarded = [];

    public function workPackages()
    {
        return $this->hasMany(WorkPackage::class, 'project_id', 'id');
    }
}
