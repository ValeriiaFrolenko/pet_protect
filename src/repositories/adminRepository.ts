import { supabase } from '../lib/supabase';
import { toAppError } from '../lib/errors';

/**
 * Перевіряє, чи є користувач адміністратором. Політика RLS дозволяє читати лише власний
 * рядок таблиці `admins`, тому відсутність рядка означає «не адмін».
 * Це лише підказка для інтерфейсу: реальний доступ до даних захищає база даних.
 */
export async function fetchIsAdmin(userId: string): Promise<boolean> {
    const { data, error } = await supabase
        .from('admins')
        .select('user_id')
        .eq('user_id', userId)
        .maybeSingle();

    if (error) {
        throw toAppError(error);
    }

    return data !== null;
}
