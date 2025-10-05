import { Article, Category, User, Analytics } from '../types';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: { fr: 'Politique', ar: 'سياسة' },
    slug: 'politics',
    icon: 'Vote',
    description: { fr: 'Actualités politiques', ar: 'الأخبار السياسية' },
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: { fr: 'Économie', ar: 'اقتصاد' },
    slug: 'economy',
    icon: 'TrendingUp',
    description: { fr: 'Actualités économiques', ar: 'الأخبار الاقتصادية' },
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    name: { fr: 'Sport', ar: 'رياضة' },
    slug: 'sports',
    icon: 'Trophy',
    description: { fr: 'Actualités sportives', ar: 'الأخبار الرياضية' },
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    name: { fr: 'Santé & Médecine', ar: 'طب وصحة' },
    slug: 'health',
    icon: 'Heart',
    description: { fr: 'Actualités santé', ar: 'أخبار الصحة' },
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '5',
    name: { fr: 'Science & Technologie', ar: 'علوم وتكنولوجيا' },
    slug: 'science',
    icon: 'Beaker',
    description: { fr: 'Actualités scientifiques', ar: 'الأخبار العلمية' },
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@newsplatform.com',
    full_name: 'Admin User',
    role: 'admin',
    avatar_url: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=150',
    created_at: '2024-01-01T00:00:00Z',
    last_login: '2025-01-15T10:00:00Z',
    is_active: true,
  },
  {
    id: '2',
    email: 'marie.dubois@newsplatform.com',
    full_name: 'Marie Dubois',
    role: 'journalist',
    avatar_url: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=150',
    created_at: '2024-01-15T00:00:00Z',
    last_login: '2025-01-15T09:30:00Z',
    is_active: true,
  },
  {
    id: '3',
    email: 'ahmed.alrashid@newsplatform.com',
    full_name: 'Ahmed Al-Rashid',
    role: 'journalist',
    avatar_url: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?w=150',
    created_at: '2024-02-01T00:00:00Z',
    last_login: '2025-01-14T16:45:00Z',
    is_active: true,
  },
  {
    id: '4',
    email: 'sarah.johnson@newsplatform.com',
    full_name: 'Dr. Sarah Johnson',
    role: 'journalist',
    avatar_url: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?w=150',
    created_at: '2024-02-15T00:00:00Z',
    last_login: '2025-01-13T14:20:00Z',
    is_active: true,
  },
];

export const mockArticles: Article[] = [
  {
    id: '1',
    title: {
      fr: 'Les nouvelles technologies révolutionnent le journalisme moderne',
      ar: 'التقنيات الجديدة تثور الصحافة الحديثة'
    },
    excerpt: {
      fr: 'Une analyse approfondie de l\'impact des nouvelles technologies sur le monde du journalisme et les médias.',
      ar: 'تحليل عميق لتأثير التقنيات الجديدة على عالم الصحافة والإعلام.'
    },
    content: {
      fr: 'Le journalisme connaît une transformation sans précédent grâce aux nouvelles technologies...',
      ar: 'تشهد الصحافة تحولاً غير مسبوق بفضل التقنيات الجديدة...'
    },
    image_url: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg',
    category_id: '5',
    author_id: '2',
    status: 'published',
    published_at: '2025-01-15T10:00:00Z',
    created_at: '2025-01-14T15:00:00Z',
    updated_at: '2025-01-15T10:00:00Z',
    read_time: 8,
    is_featured: true,
    tags: ['technology', 'journalism', 'innovation'],
  },
  {
    id: '2',
    title: {
      fr: 'L\'économie mondiale face aux défis climatiques',
      ar: 'الاقتصاد العالمي يواجه التحديات المناخية'
    },
    excerpt: {
      fr: 'Comment les entreprises s\'adaptent aux nouveaux enjeux environnementaux et économiques.',
      ar: 'كيف تتكيف الشركات مع التحديات البيئية والاقتصادية الجديدة.'
    },
    content: {
      fr: 'Les changements climatiques imposent de nouveaux défis à l\'économie mondiale...',
      ar: 'تفرض التغيرات المناخية تحديات جديدة على الاقتصاد العالمي...'
    },
    image_url: 'https://images.pexels.com/photos/256302/pexels-photo-256302.jpeg',
    category_id: '2',
    author_id: '3',
    status: 'pending',
    created_at: '2025-01-14T12:00:00Z',
    updated_at: '2025-01-14T12:00:00Z',
    read_time: 12,
    is_featured: false,
    tags: ['economy', 'climate', 'business'],
  },
  {
    id: '3',
    title: {
      fr: 'Révolution dans les soins de santé numériques',
      ar: 'ثورة في الرعاية الصحية الرقمية'
    },
    excerpt: {
      fr: 'Les innovations technologiques transforment la médecine et améliorent l\'accès aux soins.',
      ar: 'الابتكارات التكنولوجية تحول الطب وتحسن الوصول إلى الرعاية.'
    },
    content: {
      fr: 'La télémédecine et les applications de santé révolutionnent la façon dont nous accédons aux soins médicaux...',
      ar: 'الطب عن بُعد وتطبيقات الصحة تحدث ثورة في طريقة وصولنا للرعاية الطبية...'
    },
    image_url: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg',
    category_id: '4',
    author_id: '4',
    status: 'draft',
    created_at: '2025-01-13T09:15:00Z',
    updated_at: '2025-01-13T09:15:00Z',
    read_time: 6,
    is_featured: false,
    tags: ['health', 'technology', 'telemedicine'],
  },
];

export const mockAnalytics: Analytics = {
  total_articles: 156,
  published_articles: 142,
  draft_articles: 8,
  pending_articles: 6,
  total_users: 24,
  active_journalists: 18,
  monthly_views: 45230,
  weekly_growth: 12.5,
};

// Add relationships
mockArticles.forEach(article => {
  article.author = mockUsers.find(user => user.id === article.author_id);
  article.category = mockCategories.find(cat => cat.id === article.category_id);
});