<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\Attribute;

class Boq extends Model
{
    protected $guarded = [];
    protected $appends = ['actual_qty', 'progress', 'amount'];

    public function workPackage()
    {
        return $this->belongsTo(WorkPackage::class, 'work_package_id', 'id');
    }

    public function progressEntries()
    {
        return $this->hasMany(ProgressEntry::class, 'boq_id', 'id');
    }

    protected function actualQty(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->relationLoaded('progressEntries')) {
                    return $this->progressEntries->sum('actual_qty');
                }

                return $this->progressEntries()->sum('actual_qty');
            }
        );
    }

    protected function progress(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->relationLoaded('progressEntries')) {
                    return $this->progressEntries->sum('actual_qty') / $this->budget_qty;
                }

                return $this->progressEntries()->sum('actual_qty') / $this->budget_qty;
            }
        );
    }

    protected function amount(): Attribute
    {
        return Attribute::make(
            get: function () {
                return $this->budget_qty * $this->unit_rate;
            }
        );
    }

    protected function casts(): array
    {
        return [
            'actual_qty' => 'double',
            'progress' => 'double',
            'amount' => 'double',
        ];
    }
}
