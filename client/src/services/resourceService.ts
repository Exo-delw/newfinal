import apiClient from '@/lib/axios';
import { ResourceItem, ApiResponse } from '@/types';

export const resourceService = {
  // Public
  getAll: async (page = 1) => {
    const response = await apiClient.get<ApiResponse<ResourceItem[]>>(`/api/v1/resources?page=${page}`);
    return response.data;
  },

  // Admin
  getAdminAll: async (page = 1) => {
    const response = await apiClient.get<ApiResponse<ResourceItem[]>>(`/api/v1/admin/resources?page=${page}`);
    return response.data;
  },

  create: async (formData: FormData) => {
    const response = await apiClient.post('/api/v1/admin/resources', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  delete: async (id: number) => {
    return await apiClient.delete(`/api/v1/admin/resources/${id}`);
  }
};