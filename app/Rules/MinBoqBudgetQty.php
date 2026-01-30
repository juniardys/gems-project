<?php

namespace App\Rules;

use Closure;
use App\Models\Boq;
use App\Models\ProgressEntry;
use Illuminate\Contracts\Validation\ValidationRule;

class MinBoqBudgetQty implements ValidationRule
{
    protected $boq;

    /**
     * Create a new rule instance.
     *
     * @param  Boq  $boq
     * @return void
     */
    public function __construct($boq)
    {
        $this->boq = $boq;
    }

    /**
     * Run the validation rule.
     *
     * @param  string  $attribute
     * @param  mixed  $value
     * @param  Closure  $fail
     * @return void
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $sumActualQty = $this->boq->progressEntries()->sum('actual_qty');

        $allowedMinQty = $sumActualQty;
        if (is_numeric($value) && $value < $allowedMinQty) {
            $fail("The :attribute must not be less than {$allowedMinQty} (Sum of actual qty of progress entries).");
        }
    }
}
