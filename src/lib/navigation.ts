import type { NavItem } from '../app/navigation';

// Параметри, що змінюють лише подання сторінки й не враховуються під час порівняння пунктів меню.
const DISPLAY_PARAMS: readonly string[] = ['page', 'q', 'sort'];

function significantParams(params: URLSearchParams): string {
    return [...params]
        .filter(([key]) => !DISPLAY_PARAMS.includes(key))
        .map(([key, value]) => `${key}=${value}`)
        .sort()
        .join('&');
}

/**
 * Перевіряє, чи відповідає пункт меню поточній адресі. Параметри `page`, `q` і `sort` ігноруються,
 * тому пункт залишається активним під час пагінації, пошуку та сортування.
 */
export function isNavItemActive(to: string, pathname: string, search: string): boolean {
    const [targetPath = '', targetQuery = ''] = to.split('?');

    if (targetPath !== pathname) {
        return false;
    }

    return (
        significantParams(new URLSearchParams(targetQuery)) ===
        significantParams(new URLSearchParams(search))
    );
}

/**
 * Перевіряє, чи активний сам пункт або один із вкладених. Використовується для автоматичного
 * розкриття груп бічного меню.
 */
export function containsActiveItem(item: NavItem, pathname: string, search: string): boolean {
    return (
        isNavItemActive(item.to, pathname, search) ||
        (item.children ?? []).some((child) => containsActiveItem(child, pathname, search))
    );
}
