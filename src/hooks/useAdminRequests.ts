import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { decideRequest, fetchAdminRequests } from '../repositories/adminRequestsRepository';
import { adoptionKeys } from './useAdoption';
import { animalsKeys } from './useAnimals';
import type { AppError } from '../lib/errors';
import type { AdminAdoptionRequest, DecideRequestInput } from '../types/admin';

// Починається з ключа власних заявок користувача, тому рішення адміна оновлює обидва списки.
export const adminRequestsKey = [...adoptionKeys.all, 'admin'] as const;

/** Усі заявки на усиновлення (лише для адмінів: політика RLS). */
export function useAdminRequests() {
    return useQuery<AdminAdoptionRequest[], AppError>({
        queryKey: adminRequestsKey,
        queryFn: fetchAdminRequests,
    });
}

/**
 * Схвалює або відхиляє заявку. Після рішення оновлює заявки та тварин (змінюється їхній
 * статус).
 */
export function useDecideRequest() {
    const queryClient = useQueryClient();

    return useMutation<AdminAdoptionRequest, AppError, DecideRequestInput>({
        mutationFn: decideRequest,
        onSettled: () => {
            void queryClient.invalidateQueries({ queryKey: adoptionKeys.all });
            void queryClient.invalidateQueries({ queryKey: animalsKeys.all });
        },
    });
}
