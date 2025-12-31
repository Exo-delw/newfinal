import { blogService } from "@/services/blogService";
import { BlogDetail } from "./BlogDetail";
import { notFound } from "next/navigation";

// Optional: Metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const blog = await blogService.getBySlug(slug);
    return {
      title: blog.title,
      description: blog.short_description,
    };
  } catch (e) {
    return { title: 'Blog Not Found' };
  }
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    // Fetch Main Blog and Popular posts (Sidebar) in parallel
    const [blog, popularPosts] = await Promise.all([
      blogService.getBySlug(slug),
      blogService.getPopular(2) // Get 2 posts for sidebar
    ]);

    return <BlogDetail blog={blog} popularPosts={popularPosts} />;
    
  } catch (error) {
    console.error("Blog fetch error:", error);
    notFound(); // Triggers the Next.js 404 page
  }
}