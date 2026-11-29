import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createAnimal, fetchAdminAnimals, setAnimalArchived, updateAnimal } from '../repositories/adminAnimalsRepository';
import { uploadPhoto } from '../repositories/photoRepository';
import { animalsKeys } from './useAnimals';
import type { AppError } from '../lib/errors';
import type { AnimalInput } from '../types/admin';
import type { AdminAnimal } from '../types/animal';

/** Ключ кешу адмінського списку тварин. */
export const adminAnimalsKey = [...animalsKeys.all, 'admin'] as const;

/** Дані для збереження тварини: `id` (або `null` для нової), поля і необов'язкове нове фото. */
export interface SaveAnimalRequest {
    id: number | null;
    input: AnimalInput;
    photo: File | null;
}

/** Повний список тварин для адмінки (з описом). */
export function useAdminAnimals() {
    return useQuery<AdminAnimal[], AppError>({
        queryKey: adminAnimalsKey,
        queryFn: fetchAdminAnimals,
    });
}

function useRefreshAnimals() {
    const queryClient = useQueryClient();

    // Ключ адмінського списку починається з ключа публічних списків,
    // тому один виклик оновлює обидва.
    return () => {
        void queryClient.invalidateQueries({ queryKey: animalsKeys.all });
    };
}

/**
 * Створює або оновлює тварину. Нове фото спочатку завантажується в сховище, потім його адреса
 * записується в рядок.
 */
export function useSaveAnimal() {
    return useMutation<AdminAnimal, AppError, SaveAnimalRequest>({
        mutationFn: async ({ id, input, photo }) => {
            const photoUrl = photo ? await uploadPhoto('animals', photo) : input.photo_url;
            const record = { ...input, photo_url: photoUrl };

            return id === null ? createAnimal(record) : updateAnimal(id, record);
        },
        onSettled: useRefreshAnimals(),
    });
}

export interface ArchiveAnimalRequest {
    id: number;
    isArchived: boolean;
}

export function useSetAnimalArchived() {
    return useMutation<AdminAnimal, AppError, ArchiveAnimalRequest>({
        mutationFn: ({ id, isArchived }) => setAnimalArchived(id, isArchived),
        onSettled: useRefreshAnimals(),
    });
}
