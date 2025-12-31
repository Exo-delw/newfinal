import apiClient from '@/lib/axios';
import { BlogPost, ApiResponse } from '@/types';

export const blogService = {
  // Public: Get latest posts
  getAll: async (page = 1) => {
    // Query param 'limit' will be handled by Laravel later
    const response = await apiClient.get<ApiResponse<BlogPost[]>>(`/api/v1/posts?page=${page}`);
    return response.data;
  },

  getFeatured: async () => {
    // We fetch posts with ?featured=1
    const response = await apiClient.get<ApiResponse<BlogPost[]>>(`/api/v1/posts?is_featured=1&limit=1`);
    return response.data.data[0] || null; // Return the first one or null
  },

  getPopular: async (limit = 3) => {
    
    const response = await apiClient.get<ApiResponse<BlogPost[]>>(`/api/v1/posts?limit=${limit}`);
    return response.data.data;
  },

  // Public: Get single post
  getBySlug: async (slug: string) => {
    const response = await apiClient.get<ApiResponse<BlogPost>>(`/api/v1/posts/${slug}`);
    return response.data.data;
  }, 

  // Admin: 
  // 1. Get All Posts (Including Drafts) for Admin Table
  getAdminAll: async (page = 1) => {
    const response = await apiClient.get<ApiResponse<BlogPost[]>>(`/api/v1/admin/posts?page=${page}`);
    return response.data;
  },

  // 2. Create Post
  create: async (formData: FormData) => {
    const response = await apiClient.post('/api/v1/admin/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // 3. Update Post (Uses POST + _method: PUT trick for files)
  update: async (id: number, formData: FormData) => {
    // Laravel requires this for file uploads on update
    formData.append('_method', 'PUT'); 
    
    const response = await apiClient.post(`/api/v1/admin/posts/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // 4. Delete Post
  delete: async (id: number) => {
    const response = await apiClient.delete(`/api/v1/admin/posts/${id}`);
    return response.data;
  }
};