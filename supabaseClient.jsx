import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://sqhitrnoddggjnqbohpz.supabase.co';
const supabaseKey = 'sb_publishable_XXyA19mntnO-4EMb5yiLyA_xeP6qU7o';

export const supabase = createClient(supabaseUrl, supabaseKey);