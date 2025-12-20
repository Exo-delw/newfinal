import apiClient from '@/lib/axios';
import { ContactPayload } from '@/types';

export const contactService = {
  sendMessage: async (data: ContactPayload) => {
    // POST to Laravel
    const response = await apiClient.post('/api/v1/contact', data);
    return response.data;
  }
};