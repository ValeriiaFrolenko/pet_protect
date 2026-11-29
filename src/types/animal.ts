/** Вид тварини. */
export type Species = 'dog' | 'cat' | 'other';
/** Статус тварини: доступна, зарезервована (є активна заявка), прилаштована. */
export type AnimalStatus = 'available' | 'reserved' | 'adopted';
/** Стать тварини. */
export type Sex = 'male' | 'female';

/** Тварина з повними даними. */
export interface Animal {
    id: number;
    name: string;
    species: Species;
    breed: string | null;
    age_months: number | null;
    sex: Sex | null;
    description: string;
    photo_url: string;
    status: AnimalStatus;
    created_at: string;
}

export interface AdminAnimal extends Animal {
    archived_at: string | null;
}

/** Тварина для списків: без довгого опису. */
export type AnimalListItem = Omit<Animal, 'description'>;
