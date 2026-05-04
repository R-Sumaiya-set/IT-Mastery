//Brings in the Supabase library installed with npm install
import { createClient } from '@supabase/supabase-js'

// Reads secret keys from .env.local. The ! at the end tells TypeScript "trust me, this value exists"
// NEXT_PUBLIC_ prefix means they are safe to use in the browser
const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// This client is used on the BROWSER side (students reading quizzes)
//Creates the actual database connection and exports it so any file can import and use it
export const supabase = createClient(supabaseUrl, supabaseAnon)