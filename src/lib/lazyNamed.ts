import { lazy, type ComponentType } from 'react';

/**
 * Обгортка над `React.lazy` для модулів з іменованим експортом.
 *
 * `lazy` вимагає `default`-експорт, а в проєкті сторінки експортуються за іменем
 * (`export function CatalogPage`). Ця функція підставляє потрібний експорт, тому
 * сторінки не доводиться переписувати, а Vite виносить кожну в окремий чанк.
 *
 * @example
 * const CatalogPage = lazyNamed(() => import('./pages/CatalogPage'), 'CatalogPage');
 *
 * @param load - Динамічний імпорт модуля.
 * @param name - Назва компонента, який експортує модуль.
 */
export function lazyNamed<K extends string>(
    load: () => Promise<Record<K, ComponentType>>,
    name: K,
) {
    return lazy(() => load().then((module) => ({ default: module[name] })));
}
