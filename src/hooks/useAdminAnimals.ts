import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createAnimal, fetchAdminAnimals, setAnimalArchived, updateAnimal } from '../repositories/adminAnimalsRepository';
import { uploadPhoto } from '../repositories/photoRepository';
import { animalsKeys } from './useAnimals';
import type { AppError } from '../lib/errors';
import type { AnimalInput } from '../types/admin';
import type { AdminAnimal } from '../types/animal';

/** Ключ кешу списку тварин в адмін-панелі. */
export const adminAnimalsKey = [...animalsKeys.all, 'admin'] as const;

/**
 * Дані для збереження тварини: `id` (`null` для нового запису), поля та необов'язкове нове фото.
 */
export interface SaveAnimalRequest {
    id: number | null;
    input: AnimalInput;
    photo: File | null;
}

/** Повний список тварин з описами для адмін-панелі. */
export function useAdminAnimals() {
    return useQuery<AdminAnimal[], AppError>({
        queryKey: adminAnimalsKey,
        queryFn: fetchAdminAnimals,
    });
}

function useRefreshAnimals() {
    const queryClient = useQueryClient();

    // Ключ адмінського списку починається з ключа публічних списків, тому одна інвалідація оновлює
    // всі.
    return () => {
        void queryClient.invalidateQueries({ queryKey: animalsKeys.all });
    };
}

/**
 * Створює або оновлює тварину. Нове фото спочатку завантажується у сховище, після чого його адреса
 * записується в рядок таблиці.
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

/** Параметри архівування або відновлення тварини. */
export interface ArchiveAnimalRequest {
    id: number;
    isArchived: boolean;
}

/** Архівує або відновлює тварину та оновлює списки тварин. */
export function useSetAnimalArchived() {
    return useMutation<AdminAnimal, AppError, ArchiveAnimalRequest>({
        mutationFn: ({ id, isArchived }) => setAnimalArchived(id, isArchived),
        onSettled: useRefreshAnimals(),
    });
}
