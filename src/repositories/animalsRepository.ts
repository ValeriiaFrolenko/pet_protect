import { supabase } from '../lib/supabase';
import { toAppError } from '../lib/errors';
import type { Animal, AnimalListItem } from '../types/animal';

const LIST_COLUMNS =
    'id, name, species, breed, age_months, sex, photo_url, status, created_at';
const DETAIL_COLUMNS = `${LIST_COLUMNS}, description`;

/** Усі тварини для списків (без довгого опису, щоб відповідь була легшою). */
export async function fetchAnimals(): Promise<AnimalListItem[]> {
    const { data, error } = await supabase
        .from('animals')
        .select(LIST_COLUMNS)
        .is('archived_at', null)
        .order('id');

    if (error) {
        throw toAppError(error);
    }

    return data as AnimalListItem[];
}

/** Тварина з описом за `id`. Якщо немає — помилка `not_found`. */
export async function fetchAnimalById(id: number): Promise<Animal> {
    const { data, error } = await supabase
        .from('animals')
        .select(DETAIL_COLUMNS)
        .eq('id', id)
        .is('archived_at', null)
        .single();

    if (error) {
        throw toAppError(error);
    }

    return data as Animal;
}
