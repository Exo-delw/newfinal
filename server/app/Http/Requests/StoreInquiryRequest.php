<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Public endpoint
    }

    public function rules(): array
    {
        $emailRules = app()->runningUnitTests() 
            ? 'required|email|max:100'
            : 'required|email:dns|max:100';

        return [
            'name' => 'required|string|max:100',
            'email' => $emailRules,
            'subject' => 'required|string|max:200',
            'message' => 'required|string|max:5000',
        ];
    }


}