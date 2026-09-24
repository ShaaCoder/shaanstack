import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service_type: string;
  message: string | null;
  status: string;
  created_at: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  status: string;
  notes: string | null;
  created_at: string;
};

export type Project = {
  id: string;
  client_id: string | null;
  title: string;
  description: string | null;
  status: string;
  budget: number | null;
  deadline: string | null;
  created_at: string;
};

export type Deal = {
  id: string;
  client_id: string | null;
  title: string;
  value: number;
  stage: string;
  created_at: string;
};

export type Task = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  project_id: string | null;
  due_date: string | null;
  created_at: string;
};

export type BlogCategory = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  cover_image_url: string | null;
  category_id: string | null;
  status: string;
  author_email: string | null;
  created_at: string;
  updated_at: string;
};

export type ReferralPartner = {
  id: string;
  user_id: string;
  referral_code: string;
  name: string;
  email: string;
  commission_rate: number;
  status: string;
  paypal_email: string | null;
  min_payout_amount: number;
  commission_hold_days: number;
  total_clicks: number;
  notes: string | null;
  created_at: string;
};

export type Referral = {
  id: string;
  partner_id: string;
  lead_id: string | null;
  click_id: string | null;
  referred_name: string;
  referred_email: string;
  service_type: string | null;
  status: string;
  commission_amount: number;
  project_value: number;
  qualified_at: string | null;
  converted_at: string | null;
  client_paid_at: string | null;
  commission_approved_at: string | null;
  payout_requested_at: string | null;
  paid_at: string | null;
  admin_notes: string | null;
  created_at: string;
};

export type ReferralPayout = {
  id: string;
  partner_id: string;
  referral_id: string | null;
  amount: number;
  payment_method: string;
  transaction_ref: string | null;
  status: string;
  paid_by: string | null;
  created_at: string;
};

export type ReferralClick = {
  id: string;
  partner_id: string;
  referral_code: string;
  ip_address: string | null;
  user_agent: string | null;
  referrer_url: string | null;
  converted: boolean;
  created_at: string;
};

export type PayoutRequest = {
  id: string;
  partner_id: string;
  amount: number;
  payment_method: string;
  status: string;
  admin_notes: string | null;
  processed_by: string | null;
  transaction_ref: string | null;
  requested_at: string;
  processed_at: string | null;
};

export type ReferralNotification = {
  id: string;
  partner_id: string;
  type: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export const REFERRAL_STATUSES = [
  'click', 'lead', 'qualified', 'converted', 'client_paid',
  'commission_approved', 'payout_requested', 'paid',
] as const;

export const PAYOUT_REQUEST_STATUSES = [
  'pending', 'approved', 'processing', 'paid', 'rejected',
] as const;

export type PaymentGateway = {
  id: string;
  name: string;
  gateway_type: string;
  api_key: string | null;
  api_secret: string | null;
  webhook_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
