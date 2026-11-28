import { useQuery } from '@tanstack/react-query';
import { fetchAnimalById, fetchAnimals } from '../repositories/animalsRepository';
import type { Animal, AnimalListItem } from '../types/animal';
import type { AppError } from '../lib/errors';

/** Ключі кешу тварин. `all` — префікс для масової інвалідації. */
export const animalsKeys = {
    all: ['animals'] as const,
    detail: (id: number) => ['animals', 'detail', id] as const,
};

/**
 * Усі тварини для каталогу, галереї й головної. Завантажуються одним запитом і кешуються, а
 * пошук, фільтри та пагінація виконуються на клієнті.
 */
export function useAnimals() {
    return useQuery<AnimalListItem[], AppError>({
        queryKey: animalsKeys.all,
        queryFn: fetchAnimals,
    });
}

/** Одна тварина за `id` (з описом). */
export function useAnimal(id: number) {
    return useQuery<Animal, AppError>({
        queryKey: animalsKeys.detail(id),
        queryFn: () => fetchAnimalById(id),
    });
}
