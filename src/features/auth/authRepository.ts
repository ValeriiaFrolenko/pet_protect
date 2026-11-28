import { supabase } from '../../lib/supabase';
import { AppError } from '../../lib/errors';

/** Запускає вхід через Google (OAuth) і повертає користувача на ту саму сторінку. */
export async function signInWithGoogle(): Promise<void> {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        // Повертаємо користувача на сторінку, з якої він почав вхід, а не на головну.
        options: { redirectTo: `${window.location.origin}${window.location.pathname}` },
    });

    if (error) {
        throw new AppError('unknown', error);
    }
}

/** Завершує сесію користувача. */
export async function signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut();

    if (error) {
        throw new AppError('unknown', error);
    }
}
