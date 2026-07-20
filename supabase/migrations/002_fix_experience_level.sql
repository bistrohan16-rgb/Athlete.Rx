-- Fix experience_level constraint to include 'elite'
ALTER TABLE public.athlete_profiles
  DROP CONSTRAINT IF EXISTS athlete_profiles_experience_level_check;

ALTER TABLE public.athlete_profiles
  ADD CONSTRAINT athlete_profiles_experience_level_check
  CHECK (experience_level IN ('beginner', 'intermediate', 'advanced', 'professional', 'elite'));
