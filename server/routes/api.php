<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\SubscriberController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\TestimonialController;
use App\Http\Controllers\Api\V1\InquiryController;
use App\Http\Controllers\Api\V1\ServiceController;
use App\Http\Controllers\Api\V1\PostController;
use App\Http\Controllers\Api\V1\ResourceController;


Route::prefix('v1')->group(function () {

    Route::get('/user', function (Request $request) {
        return $request->user();
    })->middleware('auth:sanctum');
    
    // --- PUBLIC ENDPOINTS ---
    Route::post('/subscribe', [SubscriberController::class, 'store']);
    Route::post('/contact', [InquiryController::class, 'store']);
    Route::post('/login', [AuthController::class, 'login']);
    
    // Public Read-Only Content
    Route::get('/services', [ServiceController::class, 'index']);
    Route::get('/services/{service}', [ServiceController::class, 'show']);
    
    Route::get('/posts', [PostController::class, 'index']);
    Route::get('/posts/{post}', [PostController::class, 'show']);

    Route::get('/testimonials', [TestimonialController::class, 'index']);

    Route::get('/resources', [ResourceController::class, 'index']);


    // --- PROTECTED ADMIN ENDPOINTS ---
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        
        // Admin Lists
        Route::get('/admin/subscribers', [SubscriberController::class, 'index']);
        Route::get('/admin/inquiries', [InquiryController::class, 'index']); // View messages
        Route::get('/admin/posts', [PostController::class, 'adminIndex']); // View drafts too
        
        // CRUD Operations
        Route::apiResource('admin/services', ServiceController::class)->except(['index', 'show']);
        Route::apiResource('admin/posts', PostController::class)->except(['index', 'show']);
        Route::apiResource('admin/testimonials', TestimonialController::class)->except(['index', 'show']);

        Route::get('/admin/resources', [ResourceController::class, 'adminIndex']);
    Route::post('/admin/resources', [ResourceController::class, 'store']);
    Route::put('/admin/resources/{id}', [ResourceController::class, 'update']); // Or use POST + _method
    Route::delete('/admin/resources/{id}', [ResourceController::class, 'destroy']);

    });

});