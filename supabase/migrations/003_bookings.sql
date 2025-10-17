-- Example migration for booking enhancements.
ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS metadata JSONB DEFAULT '{}'::jsonb;
