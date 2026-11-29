/** Кількість елементів на сторінці в списках із клієнтською пагінацією. */
export const PAGE_SIZE = 10;

/** Дані однієї сторінки та відомості для навігації. */
export interface Paged<T> {
    /** Елементи поточної сторінки. */
    items: T[];
    /** Номер поточної сторінки (від 1) у межах допустимого діапазону. */
    page: number;
    /** Кількість сторінок, щонайменше 1 навіть для порожнього списку. */
    totalPages: number;
    /** Загальна кількість елементів. */
    total: number;
}

/**
 * Повертає одну сторінку масиву (клієнтська пагінація). Номер сторінки обмежується діапазоном
 * `1..totalPages`, тому застарілий параметр `?page=99` відкриває останню сторінку.
 *
 * @param items - Повний відфільтрований і відсортований список.
 * @param page - Номер сторінки, починаючи з 1.
 * @param pageSize - Розмір сторінки, за замовчуванням {@link PAGE_SIZE}.
 */
export function paginate<T>(items: readonly T[], page: number, pageSize = PAGE_SIZE): Paged<T> {
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(Math.max(1, page), totalPages);
    const start = (current - 1) * pageSize;

    return { items: items.slice(start, start + pageSize), page: current, totalPages, total };
}
