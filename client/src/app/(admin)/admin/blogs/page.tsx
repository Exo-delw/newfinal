"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { blogService } from "@/services/blogService";
import { BlogPost } from "@/types";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminBlogsPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState<any>(null);
  const { toast } = useToast();

  const fetchPosts = async (page = 1) => {
    setLoading(true);
    try {
      const res = await blogService.getAdminAll(page);
      setPosts(res.data);
      setMeta(res.meta);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to load blogs", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this post? This cannot be undone.")) return;

    try {
      await blogService.delete(id);
      toast({ title: "Deleted", description: "Blog post removed successfully." });
      fetchPosts(meta?.current_page || 1); // Refresh list
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete post", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Blog & News</h1>
        <Link href="/admin/blogs/create">
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Plus size={18} /> Create New Post
          </Button>
        </Link>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-700 uppercase font-semibold border-b">
              <tr>
                <th className="px-6 py-4 w-20">Image</th>
                <th className="px-6 py-4">Title & Excerpt</th>
                <th className="px-6 py-4 w-32">Status</th>
                <th className="px-6 py-4 w-32">Category</th>
                <th className="px-6 py-4 w-32 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">Loading posts...</td>
                </tr>
              ) : posts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">
                    No blog posts found. Create your first one!
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                    
                    {/* Thumbnail */}
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 rounded-lg bg-gray-200 overflow-hidden border">
                        {post.thumbnail ? (
                          <img src={post.thumbnail} alt="Thumb" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">N/A</div>
                        )}
                      </div>
                    </td>

                    {/* Content Info */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900 line-clamp-1">{post.title}</div>
                      <div className="text-gray-500 text-xs line-clamp-1 mt-1">{post.short_description}</div>
                      <div className="text-xs text-gray-400 mt-1">By {post.author} • {post.human_date}</div>
                    </td>

                    {/* Status Badges */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 items-start">
                        {post.is_published ? (
                          <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium border border-green-200">
                            Published
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium border border-yellow-200">
                            Draft
                          </span>
                        )}
                        {post.is_featured && (
                          <span className="px-2 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium border border-purple-200">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded bg-gray-100 text-gray-600 text-xs border">
                        {post.category}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* View Live Button (Only if published) */}
                        {post.is_published && (
                          <Link href={`/blog/${post.slug}`} target="_blank">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-600">
                              <ExternalLink size={16} />
                            </Button>
                          </Link>
                        )}
                        
                        {/* Edit Button */}
                        <Link href={`/admin/blogs/edit/${post.slug}`}>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-orange-500">
                            <Pencil size={16} />
                          </Button>
                        </Link>

                        {/* Delete Button */}
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-gray-400 hover:text-red-600 hover:bg-red-50"
                          onClick={() => handleDelete(post.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {meta && (
          <div className="p-4 border-t flex justify-between items-center bg-gray-50">
            <div className="text-sm text-gray-500">
              Showing page {meta.current_page} of {meta.last_page}
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                disabled={meta.current_page === 1}
                onClick={() => fetchPosts(meta.current_page - 1)}
              >
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                disabled={meta.current_page === meta.last_page}
                onClick={() => fetchPosts(meta.current_page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}