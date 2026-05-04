import { createClient } from '@supabase/supabase-js'

// These values come from .env.local file
const supabaseUrl         = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE_KEY!

// This client is used on the SERVER side ONLY (API routes)
// It has full admin access — never expose this to the browser!
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRole)