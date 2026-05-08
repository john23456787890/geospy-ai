import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error(
    '[GeoSpy] Missing Supabase env vars.\n' +
    'Copy .env.example → .env.local and fill in your values.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)
