<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Http\Requests\StorePostRequest;
use App\Http\Resources\PostResource;
use App\Traits\GeneratesSlug;
use App\Traits\UploadsFiles;
use App\Traits\SanitizesHtml;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PostController extends Controller
{
    use GeneratesSlug, UploadsFiles, SanitizesHtml;

    /**
     * Public: Get latest Published posts
     */
    public function index(): AnonymousResourceCollection
    {
        // Only show published posts to public (unless admin param passed)
        $query = Post::with('author') 
                     ->where('is_published', true)
                     ->latest();
        if (request()->has('category')) {
        $query->where('category', request('category'));
        }

        // Filter: Featured (Trending)
        if (request()->has('featured')) {
            $query->where('is_featured', true);
        }

        // Allow limit for "Recent Posts" widget (e.g., ?limit=3)
        if (request()->has('limit')) {
            return PostResource::collection($query->take(request('limit'))->get());
        }

        return PostResource::collection($query->paginate(10));
    }

    /**
     * Admin: Get ALL posts (Drafts + Published)
     */
    public function adminIndex(): AnonymousResourceCollection
    {
        return PostResource::collection(Post::latest()->paginate(20));
    }

    /**
     * Public: Get Single Post
     */
    public function show(Post $post): PostResource
    {
        return new PostResource($post);
    }

    /**
     * Admin: Create Post
     */
    public function store(StorePostRequest $request): JsonResponse
    {
        $data = $request->validated();

        $data['user_id'] = $request->user()->id; // Assign current admin as author

        $data['slug'] = $this->generateSlug($data['title'], $request->slug ?? null);

        $data['content'] = $this->sanitize($data['content']);

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $this->uploadFile($request->file('thumbnail'), 'posts/thumbnails');
        }

        if ($request->hasFile('gallery')) {
            $galleryPaths = [];
            foreach ($request->file('gallery') as $file) {
                $galleryPaths[] = $this->uploadFile($file, 'posts/gallery');
            }
            $data['gallery'] = $galleryPaths; // Eloquent casts this to JSON automatically
        }
        
        $post = Post::create($data);

        return response()->json([
            'message' => 'Post created successfully.',
            'data' => new PostResource($post)
        ], 201);
    }

    /**
     * Admin: Update Post
     */
    public function update(StorePostRequest $request, $id): JsonResponse
    {
        $post = Post::findOrFail($id);
        $data = $request->validated();

        // 1. Handle Slug
        if ($request->has('slug') || $request->title !== $post->title) {
            $data['slug'] = $this->generateSlug($data['title'], $request->slug ?? null);
        }

        // 2. Handle Content Sanitization
        if (isset($data['content'])) {
            $data['content'] = $this->sanitize($data['content']);
        }

        // 3. Handle Thumbnail (Replace Logic)
        if ($request->hasFile('thumbnail')) {
            $this->deleteFile($post->thumbnail); // Delete old file
            $data['thumbnail'] = $this->uploadFile($request->file('thumbnail'), 'posts/thumbnails');
        }

        // 4. Handle Gallery (Merge Logic)
        // If user uploads NEW photos, add them to the existing list
        if ($request->hasFile('gallery')) {
            $existingGallery = $post->gallery ?? []; // Get current array
            $newGalleryPaths = [];

            foreach ($request->file('gallery') as $file) {
                $newGalleryPaths[] = $this->uploadFile($file, 'posts/gallery');
            }

            // Merge old + new
            $data['gallery'] = array_merge($existingGallery, $newGalleryPaths);
        }

        $post->update($data);

        return response()->json([
            'message' => 'Post updated successfully.',
            'data' => new PostResource($post)
        ]);
    }

    /**
     * Admin: Delete Post
     */
    public function destroy($id): JsonResponse
    {
        $post = Post::findOrFail($id);

        // Delete image file from storage
        $this->deleteFile($post->thumbnail);
        
        $post->delete();

        return response()->json(['message' => 'Post deleted successfully.']);
    }
}

