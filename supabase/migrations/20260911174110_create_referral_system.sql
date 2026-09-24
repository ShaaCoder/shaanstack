/*
# Referral System Schema

Creates tables for a referral/affiliate program where partners sign up,
get a unique referral code, track referred leads, and view earnings.

## New Tables

1. **referral_partners** — Partner profiles linked to auth.users.
   - id (uuid PK)
   - user_id (uuid, NOT NULL, DEFAULT auth.uid(), FK auth.users ON DELETE CASCADE)
   - referral_code (text, NOT NULL, UNIQUE) — short unique code
   - name (text, NOT NULL)
   - email (text, NOT NULL)
   - commission_rate (numeric, default 10) — percentage partner earns per deal
   - status (text, default 'active') — active, pending, suspended
   - paypal_email (text, nullable) — for payout
   - created_at (timestamptz)

2. **referrals** — Individual referral records linking a partner to a lead.
   - id (uuid PK)
   - partner_id (uuid, FK referral_partners ON DELETE CASCADE)
   - lead_id (uuid, FK leads ON DELETE SET NULL, nullable)
   - referred_name (text, NOT NULL)
   - referred_email (text, NOT NULL)
   - service_type (text, nullable)
   - status (text, default 'pending') — pending, contacted, converted, paid
   - commission_amount (numeric(12,2), default 0)
   - created_at (timestamptz)

## Security (RLS)

- **referral_partners**: authenticated can SELECT all; owner can INSERT and UPDATE own row.
  Column grants restrict partners from changing status or commission_rate.
- **referrals**: authenticated can SELECT all; anon can INSERT (contact form with ref code);
  authenticated can UPDATE and DELETE.
- All tables have RLS enabled.
*/

-- Referral partners table
CREATE TABLE IF NOT EXISTS referral_partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  referral_code text NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  commission_rate numeric(5,2) NOT NULL DEFAULT 10,
  status text NOT NULL DEFAULT 'active',
  paypal_email text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE referral_partners ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_referral_partners" ON referral_partners;
CREATE POLICY "auth_select_referral_partners" ON referral_partners FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_own_partner" ON referral_partners;
CREATE POLICY "auth_insert_own_partner" ON referral_partners FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "auth_update_own_partner" ON referral_partners;
CREATE POLICY "auth_update_own_partner" ON referral_partners FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

REVOKE UPDATE ON referral_partners FROM authenticated;
GRANT UPDATE (name, paypal_email) ON referral_partners TO authenticated;

-- Referrals table
CREATE TABLE IF NOT EXISTS referrals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES referral_partners(id) ON DELETE CASCADE,
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  referred_name text NOT NULL,
  referred_email text NOT NULL,
  service_type text,
  status text NOT NULL DEFAULT 'pending',
  commission_amount numeric(12,2) NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_referrals" ON referrals;
CREATE POLICY "auth_select_referrals" ON referrals FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_referrals" ON referrals;
CREATE POLICY "anon_insert_referrals" ON referrals FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_referrals" ON referrals;
CREATE POLICY "auth_update_referrals" ON referrals FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_referrals" ON referrals;
CREATE POLICY "auth_delete_referrals" ON referrals FOR DELETE
  TO authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_referral_partners_user_id ON referral_partners(user_id);
CREATE INDEX IF NOT EXISTS idx_referral_partners_referral_code ON referral_partners(referral_code);
CREATE INDEX IF NOT EXISTS idx_referrals_partner_id ON referrals(partner_id);
CREATE INDEX IF NOT EXISTS idx_referrals_lead_id ON referrals(lead_id);
CREATE INDEX IF NOT EXISTS idx_referrals_status ON referrals(status);
CREATE INDEX IF NOT EXISTS idx_referrals_created_at ON referrals(created_at DESC);
