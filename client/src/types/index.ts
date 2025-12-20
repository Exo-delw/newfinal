// Standard API Response wrapper from Laravel
export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: {
    current_page: number;
    last_page: number;
    total: number;
  };
}

// Blog Post Structure
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  thumbnail: string | null;
  content: string; // HTML or Markdown
  excerpt?: string;
  created_at: string;
}

// Service Structure
export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  icon: string | null; // URL to icon
  short_description: string;
  full_description?: string;
}

// Contact Form Payload
export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}