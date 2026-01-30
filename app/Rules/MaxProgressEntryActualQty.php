<?php

namespace App\Rules;

use App\Models\Boq;
use Closure;
use App\Models\ProgressEntry;
use Illuminate\Contracts\Validation\ValidationRule;

class MaxProgressEntryActualQty implements ValidationRule
{
    protected $boqCode;
    protected $ignoreProgressEntry;

    /**
     * Create a new rule instance.
     *
     * @param  string  $boqCode
     * @param  ProgressEntry  $ignoreProgressEntry
     * @return void
     */
    public function __construct($boqCode, $ignoreProgressEntry = null)
    {
        $this->boqCode = $boqCode;
        $this->ignoreProgressEntry = $ignoreProgressEntry;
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
        $boq = Boq::where('boq_code', $this->boqCode)->first();
        if (!$boq) {
            return;
        }

        $querySumActualQty = ProgressEntry::where('boq_id', $boq->id);
        if ($this->ignoreProgressEntry) {
            $querySumActualQty->where('id', '!=', $this->ignoreProgressEntry->id);
        }
        $sumActualQty = $querySumActualQty->sum('actual_qty');

        $allowedMaxQty = $boq->budget_qty - $sumActualQty;
        if (is_numeric($value) && $value > $allowedMaxQty) {
            $fail("The :attribute must not be greater than {$allowedMaxQty}.");
        }
    }
}
