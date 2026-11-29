import { supabase } from '../lib/supabase';
import { toAppError } from '../lib/errors';

/**
 * Перевіряє, чи є користувач адміністратором. Політика RLS дозволяє читати лише власний рядок
 * таблиці `admins`, тому його відсутність означає, що прав адміністратора немає. Результат
 * використовується інтерфейсом; доступ до даних захищає база.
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
