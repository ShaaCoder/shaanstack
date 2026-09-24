/*
# Referral System Upgrade v2

Adds click tracking, payout requests, notifications, expanded lifecycle,
admin notes, and server-side validation functions.

## Changes to existing tables (non-breaking):

### referral_partners — add columns:
  - min_payout_amount numeric(12,2) DEFAULT 50
  - total_clicks integer DEFAULT 0 (denormalized counter)
  - notes text (admin notes)

### referrals — add columns:
  - project_value numeric(12,2) DEFAULT 0
  - qualified_at timestamptz
  - converted_at timestamptz
  - client_paid_at timestamptz
  - commission_approved_at timestamptz
  - payout_requested_at timestamptz
  - paid_at timestamptz
  - admin_notes text
  - click_id uuid (FK referral_clicks ON DELETE SET NULL)

Expanded status values: click, lead, qualified, converted, client_paid,
  commission_approved, payout_requested, paid

## New tables:

1. referral_clicks — tracks every visit via a referral link
2. payout_requests — partner-initiated payout requests
3. referral_notifications — in-app notifications for partners

## SECURITY DEFINER functions:
  - calculate_commission(p_project_value, p_commission_rate) — validates and computes
  - get_partner_balance(p_partner_id) — returns available, pending, total_earned
*/

-- ============ ALTER existing tables ============

ALTER TABLE referral_partners
  ADD COLUMN IF NOT EXISTS min_payout_amount numeric(12,2) DEFAULT 50,
  ADD COLUMN IF NOT EXISTS total_clicks integer DEFAULT 0,
  ADD COLUMN IF NOT EXISTS notes text;

ALTER TABLE referrals
  ADD COLUMN IF NOT EXISTS project_value numeric(12,2) DEFAULT 0,
  ADD COLUMN IF NOT EXISTS qualified_at timestamptz,
  ADD COLUMN IF NOT EXISTS converted_at timestamptz,
  ADD COLUMN IF NOT EXISTS client_paid_at timestamptz,
  ADD COLUMN IF NOT EXISTS commission_approved_at timestamptz,
  ADD COLUMN IF NOT EXISTS payout_requested_at timestamptz,
  ADD COLUMN IF NOT EXISTS paid_at timestamptz,
  ADD COLUMN IF NOT EXISTS admin_notes text,
  ADD COLUMN IF NOT EXISTS click_id uuid;

-- ============ referral_clicks ============

CREATE TABLE IF NOT EXISTS referral_clicks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES referral_partners(id) ON DELETE CASCADE,
  referral_code text NOT NULL,
  ip_address text,
  user_agent text,
  referrer_url text,
  converted boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE referral_clicks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_clicks" ON referral_clicks;
CREATE POLICY "anon_insert_clicks" ON referral_clicks FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_select_clicks" ON referral_clicks;
CREATE POLICY "auth_select_clicks" ON referral_clicks FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_update_clicks" ON referral_clicks;
CREATE POLICY "auth_update_clicks" ON referral_clicks FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_clicks" ON referral_clicks;
CREATE POLICY "auth_delete_clicks" ON referral_clicks FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_clicks_partner_id ON referral_clicks(partner_id);
CREATE INDEX IF NOT EXISTS idx_clicks_referral_code ON referral_clicks(referral_code);
CREATE INDEX IF NOT EXISTS idx_clicks_created_at ON referral_clicks(created_at DESC);

-- FK from referrals.click_id
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'referrals_click_id_fkey'
  ) THEN
    ALTER TABLE referrals
      ADD CONSTRAINT referrals_click_id_fkey
      FOREIGN KEY (click_id) REFERENCES referral_clicks(id) ON DELETE SET NULL;
  END IF;
END $$;

-- ============ payout_requests ============

CREATE TABLE IF NOT EXISTS payout_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES referral_partners(id) ON DELETE CASCADE,
  amount numeric(12,2) NOT NULL,
  payment_method text NOT NULL DEFAULT 'paypal',
  status text NOT NULL DEFAULT 'pending',
  admin_notes text,
  processed_by text,
  transaction_ref text,
  requested_at timestamptz DEFAULT now(),
  processed_at timestamptz
);

ALTER TABLE payout_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_payout_requests" ON payout_requests;
CREATE POLICY "auth_select_payout_requests" ON payout_requests FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_own_payout_request" ON payout_requests;
CREATE POLICY "auth_insert_own_payout_request" ON payout_requests FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (
      SELECT 1 FROM referral_partners rp
      WHERE rp.id = payout_requests.partner_id AND rp.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "auth_update_payout_requests" ON payout_requests;
CREATE POLICY "auth_update_payout_requests" ON payout_requests FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_payout_requests" ON payout_requests;
CREATE POLICY "auth_delete_payout_requests" ON payout_requests FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_payout_requests_partner_id ON payout_requests(partner_id);
CREATE INDEX IF NOT EXISTS idx_payout_requests_status ON payout_requests(status);
CREATE INDEX IF NOT EXISTS idx_payout_requests_requested_at ON payout_requests(requested_at DESC);

-- ============ referral_notifications ============

CREATE TABLE IF NOT EXISTS referral_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES referral_partners(id) ON DELETE CASCADE,
  type text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE referral_notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_own_notifications" ON referral_notifications;
CREATE POLICY "auth_select_own_notifications" ON referral_notifications FOR SELECT
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM referral_partners rp
      WHERE rp.id = referral_notifications.partner_id AND rp.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "auth_insert_notifications" ON referral_notifications;
CREATE POLICY "auth_insert_notifications" ON referral_notifications FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_own_notifications" ON referral_notifications;
CREATE POLICY "auth_update_own_notifications" ON referral_notifications FOR UPDATE
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM referral_partners rp
      WHERE rp.id = referral_notifications.partner_id AND rp.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "auth_delete_own_notifications" ON referral_notifications;
CREATE POLICY "auth_delete_own_notifications" ON referral_notifications FOR DELETE
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM referral_partners rp
      WHERE rp.id = referral_notifications.partner_id AND rp.user_id = auth.uid()
    )
  );

CREATE INDEX IF NOT EXISTS idx_notifications_partner_id ON referral_notifications(partner_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON referral_notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON referral_notifications(created_at DESC);

-- ============ SECURITY DEFINER functions ============

CREATE OR REPLACE FUNCTION calculate_commission(
  p_project_value numeric,
  p_commission_rate numeric
) RETURNS numeric
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF p_project_value < 0 THEN
    RAISE EXCEPTION 'Project value cannot be negative';
  END IF;
  IF p_commission_rate < 0 OR p_commission_rate > 100 THEN
    RAISE EXCEPTION 'Commission rate must be between 0 and 100';
  END IF;
  RETURN ROUND((p_project_value * p_commission_rate / 100)::numeric, 2);
END;
$$;

CREATE OR REPLACE FUNCTION get_partner_balance(
  p_partner_id uuid
) RETURNS TABLE(available numeric, pending numeric, total_earned numeric, total_paid numeric)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT
    COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status = 'commission_approved'
    ), 0)::numeric
    - COALESCE((
      SELECT SUM(po.amount)
      FROM referral_payouts po
      WHERE po.partner_id = p_partner_id
        AND po.status = 'completed'
    ), 0)::numeric
    AS available,
    COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status IN ('converted', 'client_paid')
    ), 0)::numeric AS pending,
    COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status IN ('commission_approved', 'payout_requested', 'paid')
    ), 0)::numeric AS total_earned,
    COALESCE((
      SELECT SUM(po.amount)
      FROM referral_payouts po
      WHERE po.partner_id = p_partner_id
        AND po.status = 'completed'
    ), 0)::numeric AS total_paid;
END;
$$;

-- Grant execute to authenticated
GRANT EXECUTE ON FUNCTION calculate_commission TO authenticated;
GRANT EXECUTE ON FUNCTION get_partner_balance TO authenticated;
