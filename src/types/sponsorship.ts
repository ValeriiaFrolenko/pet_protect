/** Спонсорство тварини. `active = false` означає, що його скасовано. */
export interface Sponsorship {
    id: number;
    animal_id: number;
    user_id: string;
    monthly_amount: number;
    active: boolean;
    created_at: string;
}

/** Дані для створення спонсорства. */
export interface CreateSponsorshipInput {
    animalId: number;
    monthlyAmount: number;
}
