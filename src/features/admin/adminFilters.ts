import type { AdminAdoptionRequest } from '../../types/admin';
import type { AdoptionRequestStatus } from '../../types/adoption';
import type { Animal } from '../../types/animal';
import type { ShelterEvent } from '../../types/event';

function includesQuery(query: string, ...fields: (string | null)[]): boolean {
    return fields.some((field) => (field ?? '').toLowerCase().includes(query));
}

/** Шукає тварин за ім'ям і породою без урахування регістру. */
export function filterAnimals<T extends Animal>(animals: readonly T[], search: string): T[] {
    const query = search.trim().toLowerCase();

    return animals.filter((animal) => query === '' || includesQuery(query, animal.name, animal.breed));
}

/** Шукає події за назвою та місцем проведення. Результат відсортований від найпізнішої дати. */
export function filterEvents(events: readonly ShelterEvent[], search: string): ShelterEvent[] {
    const query = search.trim().toLowerCase();

    return events
        .filter((event) => query === '' || includesQuery(query, event.title, event.location))
        .sort((a, b) => b.starts_at.localeCompare(a.starts_at));
}

/** Фільтр заявок: конкретний статус або `all`. */
export type RequestFilter = AdoptionRequestStatus | 'all';

/** Повертає заявки з вибраним статусом. */
export function filterRequests(
    requests: readonly AdminAdoptionRequest[],
    status: RequestFilter,
): AdminAdoptionRequest[] {
    return requests.filter((request) => status === 'all' || request.status === status);
}
