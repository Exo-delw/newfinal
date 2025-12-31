import { BlogForm } from "@/components/admin/BlogForm";

export default function CreateBlogPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Create New Post</h1>
      <BlogForm />
    </div>
  );
}