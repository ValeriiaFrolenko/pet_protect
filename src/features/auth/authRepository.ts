import { supabase } from '../../lib/supabase';
import { AppError } from '../../lib/errors';

/** Запускає вхід через Google (OAuth). */
export async function signInWithGoogle(): Promise<void> {
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        // Після входу користувач повертається на сторінку, з якої почав авторизацію.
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
