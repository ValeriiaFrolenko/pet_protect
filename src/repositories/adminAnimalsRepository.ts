import { supabase } from '../lib/supabase';
import { toAppError } from '../lib/errors';
import type { AnimalInput } from '../types/admin';
import type { AdminAnimal } from '../types/animal';

const COLUMNS =
    'id, name, species, breed, age_months, sex, description, photo_url, status, created_at, archived_at';

/** Усі тварини з описом, найновіші першими. */
export async function fetchAdminAnimals(): Promise<AdminAnimal[]> {
    const { data, error } = await supabase
        .from('animals')
        .select(COLUMNS)
        .order('id', { ascending: false });

    if (error) {
        throw toAppError(error);
    }

    return data as AdminAnimal[];
}

/** Додає тварину. */
export async function createAnimal(input: AnimalInput): Promise<AdminAnimal> {
    const { data, error } = await supabase.from('animals').insert(input).select(COLUMNS).single();

    if (error) {
        throw toAppError(error);
    }

    return data as AdminAnimal;
}

/** Оновлює тварину за `id`. */
export async function updateAnimal(id: number, input: AnimalInput): Promise<AdminAnimal> {
    const { data, error } = await supabase
        .from('animals')
        .update(input)
        .eq('id', id)
        .select(COLUMNS)
        .single();

    if (error) {
        throw toAppError(error);
    }

    return data as AdminAnimal;
}

/** The database replaces the timestamp with its own time and cancels active sponsorships. */
export async function setAnimalArchived(id: number, isArchived: boolean): Promise<AdminAnimal> {
    const { data, error } = await supabase
        .from('animals')
        .update({ archived_at: isArchived ? new Date().toISOString() : null })
        .eq('id', id)
        .select(COLUMNS)
        .single();

    if (error) {
        throw toAppError(error);
    }

    return data as AdminAnimal;
}
