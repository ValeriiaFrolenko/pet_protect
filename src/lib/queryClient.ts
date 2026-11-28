import { QueryClient } from '@tanstack/react-query';
import { AppError } from './errors';

const MAX_RETRIES = 2;

/**
 * Клієнт кешу запитів. Дані «свіжі» 5 хвилин, повторюємо лише мережеві помилки (до 2 разів):
 * повтор «не знайдено» чи «немає доступу» не допоможе.
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000,
            retry: (failureCount, error) =>
                error instanceof AppError &&
                error.kind === 'network' &&
                failureCount < MAX_RETRIES,
        },
    },
});
