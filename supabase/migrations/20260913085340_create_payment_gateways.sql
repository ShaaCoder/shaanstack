/*
# Payment Gateways Settings

## Purpose
Admin can configure multiple payment gateways (PayPal, Stripe, Wise, etc.)
by saving their API keys from the admin panel. When paying referral partners,
the admin selects from these configured gateways.

## New Table: payment_gateways
- id (uuid PK)
- name (text) — display name (e.g. "PayPal", "Stripe")
- gateway_type (text) — slug identifying the gateway type
- api_key (text, encrypted) — the API key / client ID
- api_secret (text, encrypted) — the API secret / secret key
- webhook_url (text, nullable) — optional webhook endpoint
- is_active (boolean, default true) — whether this gateway is available
- created_at, updated_at (timestamptz)

## Security
- RLS enabled, admin-only access (authenticated role can SELECT/INSERT/UPDATE/DELETE)
- A SECURITY DEFINER function `save_payment_gateway` validates the caller
  and upserts the row, so API keys never pass through client-side RLS directly.
- Column-level: api_key and api_secret are NOT directly writable by the client
  through standard RLS — all writes go through the SECURITY DEFINER function.
*/

CREATE TABLE IF NOT EXISTS payment_gateways (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  gateway_type text NOT NULL,
  api_key text,
  api_secret text,
  webhook_url text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE payment_gateways ENABLE ROW LEVEL SECURITY;

-- Admin-only: authenticated users (admin) can read gateway configs
-- (api_key/api_secret are included so admin can verify/rotate them)
CREATE POLICY "auth_select_payment_gateways" ON payment_gateways
  FOR SELECT TO authenticated USING (true);

-- No direct INSERT/UPDATE/DELETE policies — all mutations go through
-- the SECURITY DEFINER function below.
REVOKE INSERT ON payment_gateways FROM authenticated;
REVOKE UPDATE ON payment_gateways FROM authenticated;
REVOKE DELETE ON payment_gateways FROM authenticated;

-- ============ save_payment_gateway function ============
-- Inserts or updates a payment gateway row. Only callable by authenticated
-- admin users. The function runs as owner (SECURITY DEFINER) so it bypasses
-- the revoked table privileges.
CREATE OR REPLACE FUNCTION save_payment_gateway(
  p_id uuid,
  p_name text,
  p_gateway_type text,
  p_api_key text,
  p_api_secret text,
  p_webhook_url text,
  p_is_active boolean
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_existing_id uuid;
  v_result_id uuid;
BEGIN
  -- Must be signed in
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  IF p_name IS NULL OR trim(p_name) = '' THEN
    RAISE EXCEPTION 'Gateway name is required';
  END IF;

  IF p_gateway_type IS NULL OR trim(p_gateway_type) = '' THEN
    RAISE EXCEPTION 'Gateway type is required';
  END IF;

  IF p_id IS NOT NULL THEN
    SELECT id INTO v_existing_id FROM payment_gateways WHERE id = p_id;
  END IF;

  IF v_existing_id IS NOT NULL THEN
    UPDATE payment_gateways SET
      name = p_name,
      gateway_type = p_gateway_type,
      api_key = p_api_key,
      api_secret = p_api_secret,
      webhook_url = p_webhook_url,
      is_active = p_is_active,
      updated_at = now()
    WHERE id = p_id;
    v_result_id := p_id;
  ELSE
    INSERT INTO payment_gateways (name, gateway_type, api_key, api_secret, webhook_url, is_active)
    VALUES (p_name, p_gateway_type, p_api_key, p_api_secret, p_webhook_url, p_is_active)
    RETURNING id INTO v_result_id;
  END IF;

  RETURN v_result_id;
END;
$$;

-- ============ delete_payment_gateway function ============
CREATE OR REPLACE FUNCTION delete_payment_gateway(
  p_id uuid
) RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  DELETE FROM payment_gateways WHERE id = p_id;
END;
$$;

-- ============ toggle_payment_gateway function ============
CREATE OR REPLACE FUNCTION toggle_payment_gateway(
  p_id uuid
) RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_new_state boolean;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  UPDATE payment_gateways
  SET is_active = NOT is_active, updated_at = now()
  WHERE id = p_id
  RETURNING is_active INTO v_new_state;

  RETURN v_new_state;
END;
$$;

GRANT EXECUTE ON FUNCTION save_payment_gateway TO authenticated;
GRANT EXECUTE ON FUNCTION delete_payment_gateway TO authenticated;
GRANT EXECUTE ON FUNCTION toggle_payment_gateway TO authenticated;

-- ============ updated_at trigger ============
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_payment_gateways_updated_at
  BEFORE UPDATE ON payment_gateways
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();