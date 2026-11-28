import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../features/auth/useAuth';
import { fetchIsAdmin } from '../repositories/adminRepository';
import type { AppError } from '../lib/errors';

/** Ключі кешу адмін-даних. */
export const adminKeys = {
    isAdmin: (userId: string | undefined) => ['admin', 'is-admin', userId] as const,
};

/**
 * Чи є поточний користувач адміністратором. Результат лише керує інтерфейсом, доступ до даних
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
        // Вимкнений запит завжди лишається в стані pending, тому «завантаження»
        // має сенс лише для користувача, що увійшов.
        isLoading: Boolean(user) && query.isPending,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    };
}
