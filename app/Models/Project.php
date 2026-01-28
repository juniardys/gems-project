<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $guarded = [];
    protected $appends = ['total_contract_value', 'overall_progress'];

    public function workPackages()
    {
        return $this->hasMany(WorkPackage::class, 'project_id', 'id');
    }

    protected function totalContractValue(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->relationLoaded('workPackages')) {
                    return $this->workPackages->sum(fn ($wp) => $wp->total_boq_amount);
                }

                return $this->workPackages()->get()->sum(fn ($wp) => $wp->total_boq_amount);
            }
        );
    }

    protected function overallProgress(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->relationLoaded('workPackages')) {
                    $totalValue = $this->workPackages->sum(fn ($wp) => $wp->total_boq_amount);

                    if ($totalValue == 0) return 0;

                    $weighted = $this->workPackages->sum(fn ($wp) => $wp->progress * $wp->total_boq_amount);

                    return $weighted / $totalValue;
                }

                $workPackages = $this->workPackages()->get();
                $totalValue = $workPackages->sum(fn ($wp) => $wp->total_boq_amount);

                if ($totalValue == 0) return 0;

                $weighted = $workPackages->sum(fn ($wp) => $wp->progress * $wp->total_boq_amount);

                return $weighted / $totalValue;

            }
        );
    }

    protected function casts(): array
    {
        return [
            'total_contract_value' => 'double',
            'overall_progress' => 'double',
        ];
    }
}
