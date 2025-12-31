<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreResourceRequest extends FormRequest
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
            'title' => 'required|string|max:200',
            'description' => 'nullable|string',
            'type' => 'required|in:file,link',
            
            // Conditional Rules
            'file_path' => 'nullable|required_if:type,file|file|max:20480', // Max 20MB
            'external_link' => 'nullable|required_if:type,link|url',
            
            'thumbnail' => 'nullable|image|max:2048',
            'is_published' => 'boolean',
        ];
    }
}
