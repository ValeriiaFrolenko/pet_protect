import { PAGE_SIZE, paginate, type Paged } from '../../lib/paginate';
import type { AnimalListItem, AnimalStatus, Species } from '../../types/animal';

export { PAGE_SIZE };

/** Спосіб сортування каталогу. */
export type SortKey = 'newest' | 'name' | 'age_asc' | 'age_desc';

/** Усі параметри каталогу. Вони зберігаються в URL, тому каталог можна відкрити за посиланням. */
export interface CatalogParams {
    search: string;
    species: Species | 'all';
    status: AnimalStatus | 'all';
    sort: SortKey;
    page: number;
}

/** Параметри, від яких залежить склад і порядок списку (без номера сторінки). */
export type CatalogFilters = Omit<CatalogParams, 'page'>;

/** Одна сторінка каталогу: тварини сторінки, загальна кількість, число сторінок. */
export type CatalogPage = Paged<AnimalListItem>;

/** Чи застосовано хоч один фільтр. Сортування і пагінація фільтрами не вважаються. */
export function hasActiveFilters(params: CatalogParams): boolean {
    return params.search.trim() !== '' || params.species !== 'all' || params.status !== 'all';
}

/**
 * Один екземпляр колатора на весь модуль: `localeCompare` щоразу створює новий,
 * а при сортуванні це тисячі викликів.
 */
const nameCollator = new Intl.Collator('uk');

/** Порівняння за віком. Тварини з невідомим віком завжди в кінці, в обох напрямках. */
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
 * Фільтрує і сортує тварин. Це «дорога» частина запиту: вона не залежить від номера
 * сторінки, тому викликайте її окремо (через `useMemo`), щоб перехід між сторінками
 * не перераховував увесь список.
 *
 * Вхідний масив не змінюється.
 */
export function filterAndSortAnimals(
    animals: readonly AnimalListItem[],
    { search, species, status, sort }: CatalogFilters,
): AnimalListItem[] {
    const query = search.trim().toLowerCase();

    // Один прохід замість трьох ланцюжкових filter: менше проміжних масивів.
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

/** Зручна обгортка: фільтрація, сортування і вибір сторінки за один виклик. */
export function buildCatalogPage(
    animals: readonly AnimalListItem[],
    params: CatalogParams,
): CatalogPage {
    return paginate(filterAndSortAnimals(animals, params), params.page);
}
