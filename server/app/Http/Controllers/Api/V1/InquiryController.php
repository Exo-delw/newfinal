<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Inquiry;
use App\Http\Requests\StoreInquiryRequest;
use Illuminate\Http\JsonResponse;
// use Illuminate\Support\Facades\Mail; // Uncomment when you set up Mail

class InquiryController extends Controller
{
    /**
     * Store a new contact message.
     */
    public function store(StoreInquiryRequest $request): JsonResponse
    {
        // 1. Create Record in DB
        $inquiry = Inquiry::create($request->validated());

        // 2. TODO: Send Email to Admin
        // Mail::to(config('mail.from.address'))->send(new ContactFormSubmitted($inquiry));

        return response()->json([
            'message' => 'Message received. We will get back to you shortly.',
            'data' => $inquiry
        ], 201);
    }

    /**
     * Admin: View all messages.
     */
    public function index(): JsonResponse
    {
        $messages = Inquiry::latest()->paginate(20);
        return response()->json($messages);
    }
}