import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
}

/**
 * Клієнт Supabase. Якщо змінні середовища не задані, застосунок одразу завершується зі зрозумілою
 * помилкою.
 */
export const supabase = createClient(supabaseUrl, supabaseKey, {
    db: { retry: false },
});
