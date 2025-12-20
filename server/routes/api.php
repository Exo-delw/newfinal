<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\SubscriberController;
use App\Http\Controllers\Api\V1\AuthController;


Route::get('/user', function (Request $request){
    return $request->user();
})->middleware('auth:sanctum');

// routes/api.php
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'env' => app()->environment(),
    ]);
});


// Version 1 of the API
Route::prefix('v1')->group(function (){
    Route::post('/subscribe', [SubscriberController::class, 'store']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::middleware('auth:sanctum')->group(function (){
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/admin/subscribers', [SubscriberController::class, 'index']);
    });
}); 