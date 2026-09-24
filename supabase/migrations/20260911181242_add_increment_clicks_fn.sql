CREATE OR REPLACE FUNCTION increment_partner_clicks(p_partner_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE referral_partners
  SET total_clicks = total_clicks + 1
  WHERE id = p_partner_id;
END;
$$;

GRANT EXECUTE ON FUNCTION increment_partner_clicks TO anon, authenticated;
