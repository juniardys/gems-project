<?php

namespace App\Http\Requests;

use App\Rules\MinBoqBudgetQty;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBoqRequest extends FormRequest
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
            'wp_code' => [
                'required',
                Rule::exists('work_packages', 'wp_code'),
            ],
            'boq_code' => [
                'required',
                Rule::unique('boqs', 'boq_code')->ignore($this->route('boq')), 
            ],
            'description' => 'required',
            'uom' => 'required',
            'budget_qty' => [
                'required',
                'numeric',
                new MinBoqBudgetQty($this->boq),
            ],
            'unit_rate' => 'required|numeric',
        ];
    }
}
