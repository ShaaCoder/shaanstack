import { supabase } from './supabase';

const COOKIE_NAME = 'ws_ref';
const COOKIE_MAX_AGE = 30 * 24 * 60 * 60;

export function setReferralCookie(code: string) {
  document.cookie = `${COOKIE_NAME}=${code}; max-age=${COOKIE_MAX_AGE}; path=/; SameSite=Lax`;
}

export function getReferralCookie(): string | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]+)`));
  return match ? match[1] : null;
}

export function clearReferralCookie() {
  document.cookie = `${COOKIE_NAME}=; max-age=0; path=/`;
}

export async function trackReferralClick(referralCode: string): Promise<string | null> {
  const { data: partner } = await supabase
    .from('referral_partners')
    .select('id, status')
    .eq('referral_code', referralCode)
    .maybeSingle();

  if (!partner || partner.status === 'suspended') return null;

  const { data, error } = await supabase
    .from('referral_clicks')
    .insert({
      partner_id: partner.id,
      referral_code: referralCode,
      user_agent: navigator.userAgent,
      referrer_url: document.referrer || null,
    })
    .select('id')
    .single();

  if (error || !data) return null;

  await supabase.rpc('increment_partner_clicks', { p_partner_id: partner.id });

  return data.id;
}

export function generateQRCodeUrl(text: string, size: number = 200): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
}
