<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Resource;
use App\Http\Requests\StoreResourceRequest;
use App\Http\Resources\ResourceModelResource;
use App\Traits\GeneratesSlug;
use App\Traits\UploadsFiles;
use Illuminate\Http\JsonResponse;

class ResourceController extends Controller
{
    use GeneratesSlug, UploadsFiles;

    // Public List
    public function index()
    {
        return ResourceModelResource::collection(Resource::where('is_published', true)->latest()->paginate(12));
    }

    // Admin List
    public function adminIndex()
    {
        return ResourceModelResource::collection(Resource::latest()->paginate(20));
    }

    // Create
    public function store(StoreResourceRequest $request): JsonResponse
    {
        $data = $request->validated();
        $data['slug'] = $this->generateSlug($data['title']);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $this->uploadFile($request->file('thumbnail'), 'resources/thumbs');
        }

        if ($request->hasFile('file_path')) {
            $data['file_path'] = $this->uploadFile($request->file('file_path'), 'resources/files');
        }

        $resource = Resource::create($data);

        return response()->json(['message' => 'Resource created', 'data' => new ResourceModelResource($resource)], 201);
    }

    // Update
    public function update(StoreResourceRequest $request, $id): JsonResponse
    {
        $resource = Resource::findOrFail($id);
        $data = $request->validated();

        // Handle File Replacement
        if ($request->hasFile('file_path')) {
            $this->deleteFile($resource->file_path);
            $data['file_path'] = $this->uploadFile($request->file('file_path'), 'resources/files');
        }

        if ($request->hasFile('thumbnail')) {
            $this->deleteFile($resource->thumbnail);
            $data['thumbnail'] = $this->uploadFile($request->file('thumbnail'), 'resources/thumbs');
        }

        $resource->update($data);

        return response()->json(['message' => 'Resource updated', 'data' => new ResourceModelResource($resource)]);
    }

    // Delete
    public function destroy($id): JsonResponse
    {
        $resource = Resource::findOrFail($id);
        $this->deleteFile($resource->file_path);
        $this->deleteFile($resource->thumbnail);
        $resource->delete();

        return response()->json(['message' => 'Resource deleted']);
    }
}