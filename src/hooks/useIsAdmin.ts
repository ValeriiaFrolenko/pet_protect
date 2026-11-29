import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../features/auth/useAuth';
import { fetchIsAdmin } from '../repositories/adminRepository';
import type { AppError } from '../lib/errors';

/** Ключі кешу даних про права адміністратора. */
export const adminKeys = {
    isAdmin: (userId: string | undefined) => ['admin', 'is-admin', userId] as const,
};

/**
 * Визначає, чи є користувач адміністратором. Результат керує лише інтерфейсом; доступ до даних
 * захищає RLS.
 */
export function useIsAdmin() {
    const { user } = useAuth();
    const userId = user?.id ?? '';

    const query = useQuery<boolean, AppError>({
        queryKey: adminKeys.isAdmin(user?.id),
        queryFn: () => fetchIsAdmin(userId),
        enabled: Boolean(user),
    });

    return {
        isAdmin: query.data === true,
        // Вимкнений запит залишається у стані pending, тому ознака завантаження враховується лише
        // для авторизованого користувача.
        isLoading: Boolean(user) && query.isPending,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    };
}
