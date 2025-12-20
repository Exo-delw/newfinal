<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => \Illuminate\Support\Str::limit(strip_tags($this->content), 150),
            'content' => $this->content,
            // Return full URL for image, or null
            'thumbnail' => $this->thumbnail ? url($this->thumbnail) : null,
            'is_published' => $this->is_published,
            'created_at' => $this->created_at->format('M d, Y'),
            'human_date' => $this->created_at->diffForHumans(),
        ];
    }
}