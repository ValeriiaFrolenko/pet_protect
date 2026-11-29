import { QueryClient } from '@tanstack/react-query';
import { AppError } from './errors';

const MAX_RETRIES = 2;

/**
 * Клієнт кешу запитів. Дані вважаються актуальними 5 хвилин. Повторюються лише запити з мережевою
 * помилкою (до 2 разів): для відсутнього запису чи відмови в доступі повтор не має сенсу.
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
