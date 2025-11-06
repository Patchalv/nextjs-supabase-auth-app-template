-- ============================================================================
-- AUTO-CREATE USER PROFILE TRIGGER
-- ============================================================================
-- This migration creates a trigger that automatically creates a user profile
-- when a new user signs up via Supabase Auth.

-- ============================================================================
-- FUNCTION: Create User Profile
-- ============================================================================
-- This function automatically creates a user profile when a new auth user signs up

CREATE OR REPLACE FUNCTION create_user_profile()
RETURNS TRIGGER 
SECURITY DEFINER  -- Runs with elevated privileges to bypass RLS
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.user_profiles (id, first_name, last_name)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger on auth.users table to create profile
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION create_user_profile();

-- ============================================================================
-- VERIFICATION & DOCUMENTATION
-- ============================================================================

COMMENT ON FUNCTION create_user_profile() IS 
    'Automatically creates a user profile when a new user signs up';

-- Test that trigger is properly created
DO $$
BEGIN
    -- Check if trigger exists
    IF NOT EXISTS (
        SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created'
    ) THEN
        RAISE EXCEPTION 'Trigger on_auth_user_created not found';
    END IF;
    
    RAISE NOTICE 'Trigger created successfully';
END $$;

