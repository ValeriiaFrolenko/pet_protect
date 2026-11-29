import { PAGE_SIZE, paginate, type Paged } from '../../lib/paginate';
import type { AnimalListItem, AnimalStatus, Species } from '../../types/animal';

export { PAGE_SIZE };

/** Спосіб сортування каталогу. */
export type SortKey = 'newest' | 'name' | 'age_asc' | 'age_desc';

/** Параметри каталогу. Зберігаються в URL, тому стан каталогу можна передати посиланням. */
export interface CatalogParams {
    search: string;
    species: Species | 'all';
    status: AnimalStatus | 'all';
    sort: SortKey;
    page: number;
}

/** Параметри, що визначають склад і порядок списку, без номера сторінки. */
export type CatalogFilters = Omit<CatalogParams, 'page'>;

/** Сторінка каталогу: її тварини, загальна кількість записів і кількість сторінок. */
export type CatalogPage = Paged<AnimalListItem>;

/** Перевіряє, чи застосовано хоча б один фільтр. Сортування та номер сторінки не враховуються. */
export function hasActiveFilters(params: CatalogParams): boolean {
    return params.search.trim() !== '' || params.species !== 'all' || params.status !== 'all';
}

/**
 * Спільний екземпляр для всього модуля: повторне використання колатора ефективніше під час
 * сортування, ніж виклики localeCompare з локаллю.
 */
const nameCollator = new Intl.Collator('uk');

/**
 * Порівнює тварин за віком. Записи з невідомим віком розміщуються наприкінці за будь-якого
 * напрямку.
 */
function compareAge(a: AnimalListItem, b: AnimalListItem, direction: 1 | -1): number {
    if (a.age_months === null && b.age_months === null) return 0;
    if (a.age_months === null) return 1;
    if (b.age_months === null) return -1;
    return (a.age_months - b.age_months) * direction;
}

const comparators: Record<SortKey, (a: AnimalListItem, b: AnimalListItem) => number> = {
    newest: (a, b) => b.id - a.id,
    name: (a, b) => nameCollator.compare(a.name, b.name),
    age_asc: (a, b) => compareAge(a, b, 1),
    age_desc: (a, b) => compareAge(a, b, -1),
};

/**
 * Фільтрує та сортує тварин, не змінюючи вхідний масив. Результат не залежить від номера сторінки,
 * тому функцію варто викликати окремо через `useMemo`, щоб не повторювати обчислення під час
 * переходу між сторінками.
 */
export function filterAndSortAnimals(
    animals: readonly AnimalListItem[],
    { search, species, status, sort }: CatalogFilters,
): AnimalListItem[] {
    const query = search.trim().toLowerCase();

    // Один прохід замість трьох послідовних filter не створює проміжних масивів.
    return animals
        .filter(
            (animal) =>
                (species === 'all' || animal.species === species) &&
                (status === 'all' || animal.status === status) &&
                (!query ||
                    animal.name.toLowerCase().includes(query) ||
                    (animal.breed ?? '').toLowerCase().includes(query)),
        )
        .sort(comparators[sort]);
}

/** Виконує фільтрацію, сортування та вибір сторінки за один виклик. */
export function buildCatalogPage(
    animals: readonly AnimalListItem[],
    params: CatalogParams,
): CatalogPage {
    return paginate(filterAndSortAnimals(animals, params), params.page);
}
