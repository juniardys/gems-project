<?php

namespace App\Http\Requests;

use App\Rules\MaxProgressEntryActualQty;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProgressEntryRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'boq_code' => [
                'required',
                Rule::exists('boqs', 'boq_code'),
            ],
            'progress_date' => 'required|date',
            'actual_qty' => [
                'required',
                'numeric',
                new MaxProgressEntryActualQty($this->boq_code, $this->route('progress_entry')),
            ],
        ];
    }
}
