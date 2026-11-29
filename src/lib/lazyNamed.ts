import { lazy, type ComponentType } from 'react';

/**
 * Обгортка над `React.lazy` для модулів з іменованим експортом. `lazy` очікує експорт `default`, а
 * сторінки проєкту експортуються за іменем. Функція підставляє потрібний експорт, тому кожну
 * сторінку можна винести в окремий чанк без зміни її коду.
 *
 * @example
 * const CatalogPage = lazyNamed(() => import('./pages/CatalogPage'), 'CatalogPage');
 *
 * @param load - Динамічний імпорт модуля.
 * @param name - Назва експортованого компонента.
 */
export function lazyNamed<K extends string>(
    load: () => Promise<Record<K, ComponentType>>,
    name: K,
) {
    return lazy(() => load().then((module) => ({ default: module[name] })));
}
