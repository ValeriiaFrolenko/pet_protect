import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void): () => void {
    const mediaQuery = window.matchMedia(QUERY);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
}

function getSnapshot(): boolean {
    return window.matchMedia(QUERY).matches;
}

/**
 * Чи просить користувач в ОС менше анімацій. Підписка через `useSyncExternalStore`, тому
 * значення оновлюється на льоту. На сервері повертає `false`.
 */
export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
