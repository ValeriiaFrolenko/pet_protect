/** Елемент панелі пагінації: номер сторінки або пропуск («…»). */
export type PageItem = number | 'gap';

/**
 * Формує елементи панелі пагінації: першу, останню, поточну та сусідні сторінки з пропусками,
 * наприклад `1 … 4 5 6 … 20`.
 */
export function getPageItems(current: number, total: number, siblings = 1): PageItem[] {
    const pages = new Set<number>([1, total]);

    for (let page = current - siblings; page <= current + siblings; page += 1) {
        if (page >= 1 && page <= total) {
            pages.add(page);
        }
    }

    const sorted = [...pages].sort((a, b) => a - b);
    const items: PageItem[] = [];

    sorted.forEach((page, index) => {
        const previous = sorted[index - 1];

        if (previous !== undefined) {
            if (page - previous === 2) {
                items.push(previous + 1);
            } else if (page - previous > 2) {
                items.push('gap');
            }
        }

        items.push(page);
    });

    return items;
}
