ALTER TABLE public.bookings ALTER COLUMN estimated_price_gbp DROP NOT NULL;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS email_error text;