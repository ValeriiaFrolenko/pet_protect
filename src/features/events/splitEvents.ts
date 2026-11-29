import type { ShelterEvent } from '../../types/event';

/** Майбутні та минулі події. */
export interface EventGroups {
    upcoming: ShelterEvent[];
    past: ShelterEvent[];
}

/**
 * Розділяє події на майбутні та минулі. Майбутні відсортовані від найближчої, минулі від
 * найновішої.
 *
 * @param events - Усі події.
 * @param now - Поточний момент. Передається параметром, щоб функція залишалася чистою та придатною
 * до тестування.
 */
export function splitEvents(events: readonly ShelterEvent[], now: Date): EventGroups {
    const time = (event: ShelterEvent) => new Date(event.starts_at).getTime();
    const sorted = [...events].sort((a, b) => time(a) - time(b));

    return {
        upcoming: sorted.filter((event) => time(event) >= now.getTime()),
        past: sorted.filter((event) => time(event) < now.getTime()).reverse(),
    };
}
