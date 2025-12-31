<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ResourceModelResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
            'type' => $this->type,
            
            // Generate full URLs
            'file_url' => $this->file_path ? url($this->file_path) : null,
            'link_url' => $this->external_link,
            'thumbnail' => $this->thumbnail ? url($this->thumbnail) : null,
            
            'file_size' => $this->file_path && \Storage::disk('public')->exists(str_replace('/storage/', '', $this->file_path)) 
                ? round(\Storage::disk('public')->size(str_replace('/storage/', '', $this->file_path)) / 1024 / 1024, 2) . ' MB'
                : null,

            'is_published' => $this->is_published,
            'created_at' => $this->created_at->format('M d, Y'),
        ];
    }
}
