import { supabase } from '../lib/supabase';
import { toAppError } from '../lib/errors';
import type { CreateSponsorshipInput, Sponsorship } from '../types/sponsorship';

const COLUMNS = 'id, animal_id, user_id, monthly_amount, active, created_at';

/** Повертає спонсорства поточного користувача. */
export async function fetchMySponsorships(): Promise<Sponsorship[]> {
    const { data, error } = await supabase
        .from('sponsorships')
        .select(COLUMNS)
        .order('created_at', { ascending: false });

    if (error) {
        throw toAppError(error);
    }

    return data as Sponsorship[];
}

/**
 * Створює щомісячне спонсорство. Унікальний індекс бази забороняє друге активне спонсорство тієї
 * самої тварини (помилка `conflict`).
 */
export async function createSponsorship(input: CreateSponsorshipInput): Promise<Sponsorship> {
    const { data, error } = await supabase
        .from('sponsorships')
        .insert({ animal_id: input.animalId, monthly_amount: input.monthlyAmount })
        .select(COLUMNS)
        .single();

    if (error) {
        throw toAppError(error);
    }

    return data as Sponsorship;
}

/** Скасовує спонсорство, не видаляючи запис. */
export async function cancelSponsorship(id: number): Promise<Sponsorship> {
    const { data, error } = await supabase
        .from('sponsorships')
        .update({ active: false })
        .eq('id', id)
        .select(COLUMNS)
        .single();

    if (error) {
        throw toAppError(error);
    }

    return data as Sponsorship;
}
