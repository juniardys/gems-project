<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateWorkPackageRequest extends FormRequest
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
            'project_code' => [
                'required',
                Rule::exists('projects', 'project_code'),
            ],
            'wp_code' => [
                'required',
                Rule::unique('work_packages', 'wp_code')->ignore($this->route('work_package')),
            ],
            'wp_name' => 'required',
            'discipline_code' => 'required'
        ];
    }
}
