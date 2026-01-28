<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class WorkPackage extends Model
{
    protected $guarded = [];
    protected $appends = ['total_boq_amount', 'progress'];

    public function project()
    {
        return $this->belongsTo(Project::class, 'project_id', 'id');
    }

    public function boqs()
    {
        return $this->hasMany(Boq::class, 'work_package_id', 'id');
    }

    protected function totalBoqAmount(): Attribute
    {
        return Attribute::make(
            get: function () {
                if ($this->relationLoaded('boqs')) {
                    return $this->boqs->sum(fn($boq) => $boq->amount);
                }

                return $this->boqs()
                    ->selectRaw('SUM(budget_qty * unit_rate) as total')
                    ->value('total') ?? 0;
            }
        );
    }

    protected function progress(): Attribute
    {
        return Attribute::make(
            get: function () {
                // Kalau boqs sudah di-load, pakai accessor BOQ
                if ($this->relationLoaded('boqs')) {
                    $totalAmount = $this->boqs->sum(fn ($boq) => $boq->amount);

                    if ($totalAmount == 0) return 0;

                    $weighted = $this->boqs->sum(function ($boq) {
                        return $boq->progress * $boq->amount;
                    });

                    return $weighted / $totalAmount;
                }

                $boqs = $this->boqs()->get();
                $totalAmount = $boqs->sum(fn ($boq) => $boq->amount);

                if ($totalAmount == 0) return 0;

                $weighted = $boqs->sum(function ($boq) {
                    return $boq->progress * $boq->amount;
                });

                return $weighted / $totalAmount;
            }
        );
    }

    protected function casts(): array
    {
        return [
            'total_boq_amount' => 'double',
            'progress' => 'double',
        ];
    }
}
