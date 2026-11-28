/** Статус заявки: очікує, схвалена, відхилена, скасована користувачем. */
export type AdoptionRequestStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

/** Заявка на усиновлення. */
export interface AdoptionRequest {
    id: number;
    animal_id: number;
    user_id: string;
    message: string;
    status: AdoptionRequestStatus;
    created_at: string;
}

/** Дані для створення заявки. */
export interface CreateAdoptionRequestInput {
    animalId: number;
    message: string;
}

/** Заявка разом зі скороченими даними тварини (`null`, якщо її вже видалено). */
export interface AdoptionRequestWithAnimal extends AdoptionRequest {
    animal: { name: string; photo_url: string } | null;
}
