// Standard API Response wrapper from Laravel
export interface ApiResponse<T> {
  data: T;
  message?: string;
  meta?: {
    current_page: number;
    last_page: number;
    total: number;
  };
  links?: any;
}

// Blog Post Structure
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  short_description: string; 
  content: string;
  thumbnail: string | null;
  gallery: string[]; 
  category: string; 
  author: string;   
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  human_date: string;
}

// Service Structure
export interface ServiceItem {
  id: number;
  title: string;
  slug: string;
  icon: string | null;
  short_description: string;
  content?: string;
  gallery: string[]; 
  data: string;
}

// Contact Form Payload
export interface ContactPayload {
  fullname: string; 
  email: string;
  phone_number: string; 
  subject: string;
  message: string;
}

export interface Inquiry extends ContactPayload {
  id: number;
  is_read: boolean;
  created_at: string;
}

export interface Testimonial {
  id: number;
  title: string; // Name
  subtitle: string; // Role
  content: string;
  image: string | null;
  is_featured: boolean;
}

export interface ResourceItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  type: 'file' | 'link';
  file_url: string | null;
  link_url: string | null;
  thumbnail: string | null;
  file_size: string | null;
  is_published: boolean;
  created_at: string;
}