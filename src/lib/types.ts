export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string | null;
  sort_order: number;
};

export type Freelancer = {
  id: string;
  user_id: string | null;
  full_name: string;
  headline: string | null;
  bio: string | null;
  avatar_url: string | null;
  location: string | null;
  category_id: string | null;
  skills: string[];
  hourly_rate: number | null;
  languages: string[];
  availability: string;
  verified: boolean;
  rating: number;
  review_count: number;
  completed_projects: number;
  response_time: string | null;
  admin_role: string | null;
  suspended: boolean;
  created_at: string;
  updated_at: string;
};

export type Service = {
  id: string;
  freelancer_id: string;
  title: string;
  slug: string;
  description: string | null;
  category_id: string | null;
  price: number;
  delivery_days: number;
  image_url: string | null;
  gallery: string[];
  tags: string[];
  rating: number;
  review_count: number;
  orders: number;
  featured: boolean;
  status: string;
  created_at: string;
};

export type Job = {
  id: string;
  client_id: string | null;
  title: string;
  description: string | null;
  category_id: string | null;
  budget: number | null;
  budget_type: string;
  duration: string | null;
  experience_level: string | null;
  skills: string[];
  status: string;
  proposals_count: number;
  suspended: boolean;
  created_at: string;
};

export type Review = {
  id: string;
  freelancer_id: string;
  service_id: string | null;
  client_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  author: string;
  cover_url: string | null;
  category: string | null;
  tags: string[];
  published: boolean;
  published_at: string;
  created_at: string;
};

export type FreelancerWithCategory = Freelancer & {
  category?: Category | null;
};

export type ServiceWithRelations = Service & {
  freelancer?: Freelancer | null;
  category?: Category | null;
};

export type JobWithCategory = Job & {
  category?: Category | null;
};

export type SupportTicket = {
  id: string;
  user_email: string;
  user_name: string;
  subject: string;
  message: string;
  category: string;
  priority: string;
  status: string;
  assigned_to: string | null;
  admin_reply: string | null;
  created_at: string;
  updated_at: string;
};

export type Withdrawal = {
  id: string;
  freelancer_id: string | null;
  freelancer_name: string;
  amount: number;
  payment_method: string;
  payment_details: string | null;
  status: string;
  processed_by: string | null;
  processed_at: string | null;
  admin_note: string | null;
  created_at: string;
};

export type AuditLog = {
  id: string;
  admin_email: string;
  action: string;
  target_type: string;
  target_id: string | null;
  details: string | null;
  created_at: string;
};

export type SiteSetting = {
  id: string;
  key: string;
  value: string;
  description: string | null;
  updated_at: string;
};

export type AdminRole = 'super_admin' | 'admin' | 'moderator' | null;

export type AdminPermission =
  | 'view_dashboard'
  | 'manage_users'
  | 'verify_freelancers'
  | 'moderate_jobs'
  | 'manage_payments'
  | 'approve_withdrawals'
  | 'manage_tickets'
  | 'manage_settings'
  | 'view_audit_logs';
