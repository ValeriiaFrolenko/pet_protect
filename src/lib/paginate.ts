/** Кількість елементів на сторінці в усіх списках з клієнтською пагінацією. */
export const PAGE_SIZE = 10;

/** Одна сторінка зрізу з даними та інформація, потрібна для навігації. */
export interface Paged<T> {
    /** Елементи поточної сторінки. */
    items: T[];
    /** Номер поточної сторінки (від 1), уже приведений до допустимого діапазону. */
    page: number;
    /** Загальна кількість сторінок, щонайменше 1 (навіть для порожнього списку). */
    totalPages: number;
    /** Загальна кількість елементів до розбиття на сторінки. */
    total: number;
}

/**
 * Вирізає одну сторінку з масиву (клієнтська пагінація).
 *
 * Некоректний номер сторінки не викликає помилки: він обмежується діапазоном
 * `1..totalPages`, тому користувач із застарілим `?page=99` побачить останню сторінку.
 *
 * @param items - Повний (уже відфільтрований і відсортований) список.
 * @param page - Бажаний номер сторінки, починаючи з 1.
 * @param pageSize - Розмір сторінки, за замовчуванням {@link PAGE_SIZE}.
 */
export function paginate<T>(items: readonly T[], page: number, pageSize = PAGE_SIZE): Paged<T> {
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(Math.max(1, page), totalPages);
    const start = (current - 1) * pageSize;

    return { items: items.slice(start, start + pageSize), page: current, totalPages, total };
}
