/*
# Referral Payouts Table

Creates a table to track individual payout payments made to referral partners.

## New Table

1. **referral_payouts** — Records of payments made to partners.
   - id (uuid PK)
   - partner_id (uuid, FK referral_partners ON DELETE CASCADE)
   - referral_id (uuid, FK referrals ON DELETE SET NULL, nullable) — which referral was paid
   - amount (numeric(12,2), NOT NULL) — amount paid
   - payment_method (text, default 'paypal') — paypal, bank_transfer, other
   - transaction_ref (text, nullable) — transaction reference / confirmation number
   - status (text, default 'completed') — completed, pending, failed
   - paid_by (text, nullable) — admin email who made the payment
   - created_at (timestamptz)

## Security (RLS)

- Authenticated can SELECT all payouts (admin + partner dashboard).
- Authenticated can INSERT payouts (admin creates them).
- Authenticated can UPDATE and DELETE payouts (admin manages them).
*/

CREATE TABLE IF NOT EXISTS referral_payouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid NOT NULL REFERENCES referral_partners(id) ON DELETE CASCADE,
  referral_id uuid REFERENCES referrals(id) ON DELETE SET NULL,
  amount numeric(12,2) NOT NULL,
  payment_method text NOT NULL DEFAULT 'paypal',
  transaction_ref text,
  status text NOT NULL DEFAULT 'completed',
  paid_by text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE referral_payouts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "auth_select_payouts" ON referral_payouts;
CREATE POLICY "auth_select_payouts" ON referral_payouts FOR SELECT
  TO authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_payouts" ON referral_payouts;
CREATE POLICY "auth_insert_payouts" ON referral_payouts FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_payouts" ON referral_payouts;
CREATE POLICY "auth_update_payouts" ON referral_payouts FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_payouts" ON referral_payouts;
CREATE POLICY "auth_delete_payouts" ON referral_payouts FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_payouts_partner_id ON referral_payouts(partner_id);
CREATE INDEX IF NOT EXISTS idx_payouts_referral_id ON referral_payouts(referral_id);
CREATE INDEX IF NOT EXISTS idx_payouts_created_at ON referral_payouts(created_at DESC);
