<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use App\Http\Requests\StoreTestimonialRequest;
use App\Http\Resources\TestimonialResource;
use App\Traits\UploadsFiles;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TestimonialController extends Controller
{
    use UploadsFiles;

    // Public: List all
    public function index(): AnonymousResourceCollection
    {
        return TestimonialResource::collection(Testimonial::latest()->get());
    }

    // Admin: Store
    public function store(StoreTestimonialRequest $request): JsonResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image'] = $this->uploadFile($request->file('image'), 'testimonials');
        }

        // If this is set to featured, un-feature others (optional logic, but good UX)
        if (!empty($data['is_featured']) && $data['is_featured']) {
            Testimonial::where('is_featured', true)->update(['is_featured' => false]);
        }

        $testimonial = Testimonial::create($data);

        return response()->json([
            'message' => 'Testimonial added.',
            'data' => new TestimonialResource($testimonial)
        ], 201);
    }

    // Admin: Update
    public function update(StoreTestimonialRequest $request, $id): JsonResponse
    {
        $testimonial = Testimonial::findOrFail($id);
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $this->deleteFile($testimonial->image);
            $data['image'] = $this->uploadFile($request->file('image'), 'testimonials');
        }

        if (!empty($data['is_featured']) && $data['is_featured']) {
            Testimonial::where('is_featured', true)->where('id', '!=', $id)->update(['is_featured' => false]);
        }

        $testimonial->update($data);

        return response()->json([
            'message' => 'Testimonial updated.',
            'data' => new TestimonialResource($testimonial)
        ]);
    }

    // Admin: Delete
    public function destroy($id): JsonResponse
    {
        $testimonial = Testimonial::findOrFail($id);
        $this->deleteFile($testimonial->image);
        $testimonial->delete();

        return response()->json(['message' => 'Testimonial deleted.']);
    }
}