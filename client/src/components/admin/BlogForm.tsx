"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { blogService } from "@/services/blogService";
import { BlogPost } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch"; // Ensure you have this shadcn component, or use a simple checkbox
import { X, UploadCloud, ArrowLeft } from "lucide-react";
import Link from "next/link";

import 'react-quill-new/dist/quill.snow.css'; // Import styles

// Dynamic import to avoid SSR issues with Quill
const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

interface BlogFormProps {
  initialData?: BlogPost; // If provided, we are in Edit Mode
}

export function BlogForm({ initialData }: BlogFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false); 

  // --- STATE ---
  const [title, setTitle] = useState(initialData?.title || "");
  const [category, setCategory] = useState(initialData?.category || "blog");
  const [excerpt, setExcerpt] = useState(initialData?.short_description || "");
  const [content, setContent] = useState(initialData?.content || "");
  
  const [isPublished, setIsPublished] = useState(initialData?.is_published || false);
  const [isFeatured, setIsFeatured] = useState(initialData?.is_featured || false);

  // Media State
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(initialData?.thumbnail || null);
  
  const [galleryFiles, setGalleryFiles] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>(initialData?.gallery || []);

  // --- HANDLERS ---

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setThumbnailFile(file);
      setThumbnailPreview(URL.createObjectURL(file)); // Show instant preview
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setGalleryFiles((prev) => [...prev, ...files]); // Append new files
      
      // Append new previews
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setGalleryPreviews((prev) => [...prev, ...newPreviews]);
    }
  };

  const removeGalleryImage = (index: number) => {
    // Note: This logic only visually removes. 
    // For a perfect implementation, you'd need separate logic for "Existing Server Images" vs "New Local Files".
    // For simplicity in this 8-day sprint, we just remove from the preview array.
    setGalleryPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) {
      toast({ title: "Error", description: "Content cannot be empty", variant: "destructive" });
      return;
    }
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("category", category.toLowerCase()); // Backend expects lowercase
      formData.append("excerpt", excerpt);
      formData.append("content", content);
      formData.append("is_published", isPublished ? "1" : "0");
      formData.append("is_featured", isFeatured ? "1" : "0");

      if (thumbnailFile) {
        formData.append("thumbnail", thumbnailFile);
      }

      // Append multiple gallery files
      galleryFiles.forEach((file) => {
        formData.append("gallery[]", file);
      });

      if (initialData) {
        // UPDATE MODE
        await blogService.update(initialData.id, formData);
        toast({ title: "Updated", description: "Blog post updated successfully!" });
      } else {
        // CREATE MODE
        await blogService.create(formData);
        toast({ title: "Created", description: "New blog post created!" });
      }

      router.push("/admin/blogs");
      router.refresh();
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.message || "Failed to save post";
      toast({ title: "Error", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8 pb-20">
      
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Link href="/admin/blogs" className="text-gray-500 hover:text-gray-900 flex items-center gap-2">
          <ArrowLeft size={18} /> Back
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2">
            <Switch id="published" checked={isPublished} onCheckedChange={setIsPublished} />
            <Label htmlFor="published">Published</Label>
          </div>
          <Button disabled={loading} type="submit" className="bg-primary hover:bg-primary/90 min-w-30">
            {loading ? "Saving..." : initialData ? "Update Post" : "Publish Post"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT COLUMN (Main Content) --- */}
        <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-xl shadow-sm border">
          
          <div className="space-y-2">
            <Label>Post Title</Label>
            <Input 
              value={title} onChange={(e) => setTitle(e.target.value)} required 
              placeholder="Enter an engaging title..." 
              className="text-lg font-medium p-6"
            />
          </div>

          <div className="space-y-2">
            <Label>Short Description (Excerpt)</Label>
            <textarea 
              value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required 
              className="w-full border rounded-md p-3 min-h-25 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Summary for the card view..."
            />
          </div>

          <div className="space-y-2">
            <Label>Full Content</Label>
            <div className="h-100 mb-12">
              <ReactQuill 
                theme="snow" 
                value={content} 
                onChange={setContent} 
                className="h-88"
                modules={{
                  toolbar: [
                    [{ 'header': [1, 2, 3, false] }],
                    ['bold', 'italic', 'underline', 'strike'],
                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    ['link', 'clean']
                  ],
                }}
              />
            </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN (Sidebar Settings) --- */}
        <div className="space-y-6">
          
          {/* Metadata Box */}
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
            <h3 className="font-semibold text-gray-900 border-b pb-2">Settings</h3>
            
            <div className="space-y-2">
              <Label>Category</Label>
              <select 
                value={category} onChange={(e) => setCategory(e.target.value)} 
                className="w-full border p-2 rounded-md bg-gray-50"
              >
                <option value="blog">Blog</option>
                <option value="news">News</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="technology">Technology</option>
              </select>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <Label htmlFor="featured" className="cursor-pointer">Featured (Trending)</Label>
              <Switch id="featured" checked={isFeatured} onCheckedChange={setIsFeatured} />
            </div>
          </div>

          {/* Thumbnail Upload */}
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
            <Label>Main Thumbnail</Label>
            <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-gray-50 transition cursor-pointer relative overflow-hidden group">
              <input type="file" accept="image/*" onChange={handleThumbnailChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
              
              {thumbnailPreview ? (
                <div className="relative h-40 w-full">
                  <img src={thumbnailPreview} alt="Preview" className="w-full h-full object-cover rounded-md" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition text-white font-medium">
                    Change Image
                  </div>
                </div>
              ) : (
                <div className="py-8 text-gray-400 flex flex-col items-center">
                  <UploadCloud size={32} className="mb-2" />
                  <span className="text-sm">Click to upload</span>
                </div>
              )}
            </div>
          </div>

          {/* Gallery Upload */}
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-4">
            <Label>Gallery Images</Label>
            <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-gray-50 transition relative">
              <input type="file" multiple accept="image/*" onChange={handleGalleryChange} className="absolute inset-0 opacity-0 cursor-pointer" />
              <div className="py-4 text-gray-400 flex flex-col items-center">
                <UploadCloud size={24} className="mb-1" />
                <span className="text-xs">Add more images</span>
              </div>
            </div>

            {/* Preview Grid */}
            {galleryPreviews.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-4">
                {galleryPreviews.map((src, idx) => (
                  <div key={idx} className="relative h-20 group rounded-md overflow-hidden border">
                    <img src={src} alt="Gallery" className="w-full h-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => removeGalleryImage(idx)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </form>
  );
}