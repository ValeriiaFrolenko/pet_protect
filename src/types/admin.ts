import type { AdoptionRequest } from './adoption';
import type { Animal } from './animal';
import type { ShelterEvent } from './event';

/** Дані тварини для запису в базу. */
export type AnimalInput = Omit<Animal, 'id' | 'created_at'>;

/** Дані події для запису в базу. */
export type EventInput = Omit<ShelterEvent, 'id' | 'created_at'>;

/** Рішення адміна за заявкою. */
export type AdoptionDecision = 'approved' | 'rejected';

/** Заявка в адмінці: додатково пошта заявника й ім'я тварини. */
export interface AdminAdoptionRequest extends AdoptionRequest {
    requester_email: string;
    animal: { name: string } | null;
}

/** Параметри рішення за заявкою. */
export interface DecideRequestInput {
    requestId: number;
    decision: AdoptionDecision;
}
