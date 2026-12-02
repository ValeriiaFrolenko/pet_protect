import { useQuery } from '@tanstack/react-query';
import { fetchAnimalById, fetchAnimals } from '../repositories/animalsRepository';
import type { Animal, AnimalListItem } from '../types/animal';
import type { AppError } from '../lib/errors';

/** Ключі кешу тварин. Префікс `all` використовується для інвалідації всіх запитів. */
export const animalsKeys = {
    all: ['animals'] as const,
    detail: (id: number) => ['animals', 'detail', id] as const,
};

/**
 * Тварини для каталогу, галереї та головної, крім архівованих. Завантажуються одним запитом і
 * кешуються; пошук, фільтрація та пагінація виконуються на клієнті.
 */
export function useAnimals() {
    return useQuery<AnimalListItem[], AppError>({
        queryKey: animalsKeys.all,
        queryFn: fetchAnimals,
        staleTime: 0,
    });
}

/** Тварина з описом за `id`. */
export function useAnimal(id: number) {
    return useQuery<Animal, AppError>({
        queryKey: animalsKeys.detail(id),
        queryFn: () => fetchAnimalById(id),
        staleTime: 0,
    });
}
