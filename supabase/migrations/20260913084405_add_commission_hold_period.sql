/*
# Add 7-Day Commission Hold Period

## Purpose
After a client pays and the admin approves a commission, the partner must wait
7 days before that commission becomes "available" for payout requests. This
creates a holding period that protects against chargebacks and disputes.

## Changes

### 1. referral_partners — new column
- `commission_hold_days` (integer, default 7) — number of days a commission
  must wait after approval before it becomes available for withdrawal.

### 2. get_partner_balance — updated logic
The function now splits commissions into three tiers:
- **available**: commissions approved at least `commission_hold_days` ago,
  minus completed payouts.
- **pending** (on hold): commissions approved but still within the hold period,
  PLUS commissions still in converted/client_paid status (not yet approved).
- **total_earned**: all approved/payout_requested/paid commissions (unchanged).
- **total_paid**: all completed payouts (unchanged).

### 3. request_payout — new SECURITY DEFINER function
Server-enforced payout request creation. Validates:
- Caller is the partner (auth.uid matches partner.user_id)
- No existing pending/approved/processing request
- Amount >= partner's min_payout_amount
- Amount <= available balance (with hold applied)
Inserts the payout request and returns the new row id.

### 4. RLS — tighten payout_requests INSERT
The existing INSERT policy allowed any authenticated user to insert as long
as they owned the partner row. Now that requests go through the validated
function, we revoke direct INSERT from authenticated and grant EXECUTE on
the function instead. This prevents partners from bypassing the hold check.
*/

-- ============ Add hold days column ============
ALTER TABLE referral_partners
  ADD COLUMN IF NOT EXISTS commission_hold_days integer NOT NULL DEFAULT 7;

-- ============ Update get_partner_balance ============
CREATE OR REPLACE FUNCTION get_partner_balance(
  p_partner_id uuid
) RETURNS TABLE(available numeric, pending numeric, total_earned numeric, total_paid numeric)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_hold_days integer;
BEGIN
  SELECT COALESCE(commission_hold_days, 7) INTO v_hold_days
  FROM referral_partners WHERE id = p_partner_id;

  RETURN QUERY
  SELECT
    -- Available: approved commissions past the hold period, minus completed payouts
    COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status = 'commission_approved'
        AND r.commission_approved_at IS NOT NULL
        AND r.commission_approved_at <= now() - (v_hold_days || ' days')::interval
    ), 0)::numeric
    - COALESCE((
      SELECT SUM(po.amount)
      FROM referral_payouts po
      WHERE po.partner_id = p_partner_id
        AND po.status = 'completed'
    ), 0)::numeric
    AS available,

    -- Pending: not-yet-approved commissions + approved but still on hold
    COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status IN ('converted', 'client_paid')
    ), 0)::numeric
    + COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status = 'commission_approved'
        AND r.commission_approved_at IS NOT NULL
        AND r.commission_approved_at > now() - (v_hold_days || ' days')::interval
    ), 0)::numeric
    AS pending,

    -- Total earned: all approved + payout_requested + paid
    COALESCE((
      SELECT SUM(r.commission_amount)
      FROM referrals r
      WHERE r.partner_id = p_partner_id
        AND r.status IN ('commission_approved', 'payout_requested', 'paid')
    ), 0)::numeric AS total_earned,

    -- Total paid
    COALESCE((
      SELECT SUM(po.amount)
      FROM referral_payouts po
      WHERE po.partner_id = p_partner_id
        AND po.status = 'completed'
    ), 0)::numeric AS total_paid;
END;
$$;

-- ============ request_payout function ============
CREATE OR REPLACE FUNCTION request_payout(
  p_amount numeric,
  p_payment_method text
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_partner referral_partners%ROWTYPE;
  v_available numeric;
  v_existing_count integer;
  v_new_id uuid;
BEGIN
  -- Find the partner for the calling user
  SELECT * INTO v_partner
  FROM referral_partners
  WHERE user_id = auth.uid();

  IF NOT FOUND THEN
    RAISE EXCEPTION 'No partner profile found for this account';
  END IF;

  IF v_partner.status != 'active' THEN
    RAISE EXCEPTION 'Your account is not active. Contact support.';
  END IF;

  -- Validate amount
  IF p_amount IS NULL OR p_amount <= 0 THEN
    RAISE EXCEPTION 'Invalid amount';
  END IF;

  IF p_amount < v_partner.min_payout_amount THEN
    RAISE EXCEPTION 'Minimum payout amount is $%', v_partner.min_payout_amount;
  END IF;

  -- Check for existing pending/approved/processing requests
  SELECT COUNT(*) INTO v_existing_count
  FROM payout_requests
  WHERE partner_id = v_partner.id
    AND status IN ('pending', 'approved', 'processing');

  IF v_existing_count > 0 THEN
    RAISE EXCEPTION 'You already have a payout request being processed';
  END IF;

  -- Get available balance (with hold applied)
  SELECT bal.available INTO v_available
  FROM get_partner_balance(v_partner.id) bal;

  IF p_amount > v_available THEN
    RAISE EXCEPTION 'You can only request up to $%', v_available;
  END IF;

  -- Insert the payout request
  INSERT INTO payout_requests (partner_id, amount, payment_method, status)
  VALUES (v_partner.id, p_amount, p_payment_method, 'pending')
  RETURNING id INTO v_new_id;

  RETURN v_new_id;
END;
$$;

GRANT EXECUTE ON FUNCTION get_partner_balance TO authenticated;
GRANT EXECUTE ON FUNCTION request_payout TO authenticated;

-- ============ Tighten payout_requests INSERT policy ============
-- Revoke direct INSERT so partners must go through request_payout()
REVOKE INSERT ON payout_requests FROM authenticated;

DROP POLICY IF EXISTS "auth_insert_own_payout_request" ON payout_requests;
-- No replacement INSERT policy; all inserts go through the SECURITY DEFINER function.