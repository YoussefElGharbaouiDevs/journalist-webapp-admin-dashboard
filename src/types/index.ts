export interface User {
  id: string;
  email: string;
  full_name: string;
  role: 'admin' | 'journalist';
  avatar_url?: string;
  created_at: string;
  last_login?: string;
  is_active: boolean;
}

export interface Article {
  id: string;
  title: {
    fr: string;
    ar: string;
  };
  excerpt: {
    fr: string;
    ar: string;
  };
  content: {
    fr: string;
    ar: string;
  };
  image_url?: string;
  category_id: string;
  author_id: string;
  author?: User;
  category?: Category;
  status: 'draft' | 'pending' | 'published' | 'rejected';
  published_at?: string;
  created_at: string;
  updated_at: string;
  read_time: number;
  is_featured: boolean;
  tags: string[];
}

export interface Category {
  id: string;
  name: {
    fr: string;
    ar: string;
  };
  slug: string;
  icon: string;
  description?: {
    fr: string;
    ar: string;
  };
  is_active: boolean;
  created_at: string;
}

export interface MediaFile {
  id: string;
  filename: string;
  url: string;
  size: number;
  mime_type: string;
  uploaded_by: string;
  created_at: string;
}

export interface Analytics {
  total_articles: number;
  published_articles: number;
  draft_articles: number;
  pending_articles: number;
  total_users: number;
  active_journalists: number;
  monthly_views: number;
  weekly_growth: number;
}