import apiClient from '@/lib/axios';
import { Testimonial, ApiResponse } from '@/types';

export const testimonialService = {
  // Public
  getAll: async () => {
    const response = await apiClient.get<ApiResponse<Testimonial[]>>('/api/v1/testimonials');
    return response.data.data; // Return array directly
  },

  // Admin CRUD
  create: async (formData: FormData) => {
    const response = await apiClient.post('/api/v1/admin/testimonials', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  update: async (id: number, formData: FormData) => {
    formData.append('_method', 'PUT');
    const response = await apiClient.post(`/api/v1/admin/testimonials/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  delete: async (id: number) => {
    return await apiClient.delete(`/api/v1/admin/testimonials/${id}`);
  }
};