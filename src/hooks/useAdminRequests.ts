import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { decideRequest, fetchAdminRequests } from '../repositories/adminRequestsRepository';
import { adoptionKeys } from './useAdoption';
import { animalsKeys } from './useAnimals';
import type { AppError } from '../lib/errors';
import type { AdminAdoptionRequest, DecideRequestInput } from '../types/admin';

// Ключ починається з префікса заявок користувача, тому рішення адміністратора інвалідує обидва
// списки.
export const adminRequestsKey = [...adoptionKeys.all, 'admin'] as const;

/** Усі заявки на усиновлення. Доступ лише для адміністраторів забезпечує політика RLS. */
export function useAdminRequests() {
    return useQuery<AdminAdoptionRequest[], AppError>({
        queryKey: adminRequestsKey,
        queryFn: fetchAdminRequests,
        staleTime: 0,
    });
}

/** Схвалює або відхиляє заявку, після чого оновлює списки заявок і тварин. */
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
