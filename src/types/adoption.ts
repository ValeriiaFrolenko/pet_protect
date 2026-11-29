/** Статус заявки: очікує рішення, схвалена, відхилена або скасована користувачем. */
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

/** Заявка зі скороченими даними тварини (`null`, якщо дані тварини недоступні). */
export interface AdoptionRequestWithAnimal extends AdoptionRequest {
    animal: { name: string; photo_url: string } | null;
}
