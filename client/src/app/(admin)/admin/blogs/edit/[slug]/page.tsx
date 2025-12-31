"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { blogService } from "@/services/blogService";
import { BlogForm } from "@/components/admin/BlogForm";
import { BlogPost } from "@/types";

export default function EditBlogPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      blogService.getBySlug(slug as string)
        .then((data) => setPost(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [slug]);

  if (loading) return <div className="p-10 text-center">Loading post...</div>;
  if (!post) return <div className="p-10 text-center text-red-500">Post not found.</div>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Edit Post: {post.title}</h1>
      <BlogForm initialData={post} />
    </div>
  );
}