import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'PUBLIC_SUPABASE_URL';
const supabaseAnonKey = 'PUBLIC_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
