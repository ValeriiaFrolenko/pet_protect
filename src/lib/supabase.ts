import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

/**
 * Клієнт Supabase. Без змінних середовища застосунок одразу падає з зрозумілою помилкою, а не
 * «мовчки» не працює.
 */
export const supabase = createClient(supabaseUrl, supabaseKey, {
    db: { retry: false },
});
