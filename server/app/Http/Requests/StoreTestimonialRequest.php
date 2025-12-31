<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTestimonialRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:100',
            'subtitle' => 'required|string|max:100',
            'content' => 'required|string|max:500',
            'is_featured' => 'boolean',
            'image' => 'nullable|image|max:2048', // Max 2MB
        ];
    }
}