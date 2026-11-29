/** Вид тварини. */
export type Species = 'dog' | 'cat' | 'other';
/** Статус тварини: доступна, зарезервована (зокрема через активну заявку) або прилаштована. */
export type AnimalStatus = 'available' | 'reserved' | 'adopted';
/** Стать тварини. */
export type Sex = 'male' | 'female';

/** Повні дані тварини. */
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

/** Тварина в адмін-панелі. Значення `archived_at`, відмінне від `null`, означає архівний запис. */
export interface AdminAnimal extends Animal {
    archived_at: string | null;
}

/** Дані тварини для списків, без опису. */
export type AnimalListItem = Omit<Animal, 'description'>;
