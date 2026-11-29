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
 * Визначає, чи ввімкнено в ОС зменшення анімацій. Завдяки `useSyncExternalStore` зміна
 * налаштування враховується без перезавантаження. Під час серверного рендерингу повертає `false`.
 */
export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
