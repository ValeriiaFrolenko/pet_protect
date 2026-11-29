import type { AnimalInput } from '../../types/admin';
import type { Animal, AnimalStatus, Sex, Species } from '../../types/animal';

/** Максимальна довжина імені тварини. Збігається з обмеженням у базі. */
export const NAME_MAX_LENGTH = 60;
/** Максимальна довжина назви породи. Збігається з обмеженням у базі. */
export const BREED_MAX_LENGTH = 60;
/** Максимальна довжина опису тварини. Збігається з обмеженням у базі. */
export const DESCRIPTION_MAX_LENGTH = 2000;

const AGE_PATTERN = /^\d{1,3}$/;

/**
 * Значення полів форми тварини. Зберігаються рядками, як у HTML-полях; вік перетворюється на число
 * у `toAnimalInput`.
 */
export interface AnimalFormValues {
    name: string;
    species: Species;
    breed: string;
    ageMonths: string;
    sex: Sex | '';
    status: AnimalStatus;
    description: string;
}

/** Поля форми тварини, що мають перевірку. */
export type AnimalFormField = 'name' | 'breed' | 'ageMonths' | 'description';
/** Помилки за назвами полів. Відсутній ключ означає, що поле заповнене коректно. */
export type AnimalFormErrors = Partial<Record<AnimalFormField, string>>;

/** Початкові значення форми нової тварини. */
export const EMPTY_ANIMAL_FORM: AnimalFormValues = {
    name: '',
    species: 'dog',
    breed: '',
    ageMonths: '',
    sex: '',
    status: 'available',
    description: '',
};

/** Перетворює запис тварини на значення полів форми. */
export function animalToFormValues(animal: Animal): AnimalFormValues {
    return {
        name: animal.name,
        species: animal.species,
        breed: animal.breed ?? '',
        ageMonths: animal.age_months === null ? '' : String(animal.age_months),
        sex: animal.sex ?? '',
        status: animal.status,
        description: animal.description,
    };
}

/**
 * Перевіряє форму та повертає помилки за полями. Порожній об'єкт означає, що дані можна зберігати.
 */
export function validateAnimalForm(values: AnimalFormValues): AnimalFormErrors {
    const errors: AnimalFormErrors = {};
    const name = values.name.trim();
    const age = values.ageMonths.trim();

    if (name === '') {
        errors.name = 'Enter a name.';
    } else if (name.length > NAME_MAX_LENGTH) {
        errors.name = `The name must be at most ${NAME_MAX_LENGTH} characters.`;
    }

    if (values.breed.trim().length > BREED_MAX_LENGTH) {
        errors.breed = `The breed must be at most ${BREED_MAX_LENGTH} characters.`;
    }

    if (age !== '' && !AGE_PATTERN.test(age)) {
        errors.ageMonths = 'Enter a whole number of months, from 0 to 999.';
    }

    if (values.description.trim().length > DESCRIPTION_MAX_LENGTH) {
        errors.description = `The description must be at most ${DESCRIPTION_MAX_LENGTH} characters.`;
    }

    return errors;
}

/**
 * Перетворює значення форми на дані для бази: обрізає пробіли, порожні необов'язкові поля замінює
 * на `null`, вік перетворює на число. Викликати лише після успішної перевірки.
 */
export function toAnimalInput(values: AnimalFormValues, photoUrl: string): AnimalInput {
    const breed = values.breed.trim();
    const age = values.ageMonths.trim();

    return {
        name: values.name.trim(),
        species: values.species,
        breed: breed === '' ? null : breed,
        age_months: age === '' ? null : Number(age),
        sex: values.sex === '' ? null : values.sex,
        description: values.description.trim(),
        photo_url: photoUrl,
        status: values.status,
    };
}
