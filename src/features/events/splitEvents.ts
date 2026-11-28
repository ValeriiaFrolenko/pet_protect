import type { ShelterEvent } from '../../types/event';

/** Події, розділені на майбутні та минулі. */
export interface EventGroups {
    upcoming: ShelterEvent[];
    past: ShelterEvent[];
}

/**
 * Ділить події на майбутні й минулі. Майбутні йдуть від найближчої, минулі — від найсвіжішої.
 *
 * @param events - Усі події.
 * @param now - «Зараз» передається параметром, щоб функція лишалась чистою і тестованою.
 */
export function splitEvents(events: readonly ShelterEvent[], now: Date): EventGroups {
    const time = (event: ShelterEvent) => new Date(event.starts_at).getTime();
    const sorted = [...events].sort((a, b) => time(a) - time(b));

    return {
        upcoming: sorted.filter((event) => time(event) >= now.getTime()),
        past: sorted.filter((event) => time(event) < now.getTime()).reverse(),
    };
}
