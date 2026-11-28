import type { NavItem } from '../app/navigation';

// Параметри, що змінюють лише вигляд сторінки, а не саму сторінку (їх ігноруємо при порівнянні пунктів меню).
const DISPLAY_PARAMS: readonly string[] = ['page', 'q', 'sort'];

function significantParams(params: URLSearchParams): string {
    return [...params]
        .filter(([key]) => !DISPLAY_PARAMS.includes(key))
        .map(([key, value]) => `${key}=${value}`)
        .sort()
        .join('&');
}

/**
 * Чи відповідає пункт меню поточній адресі. Параметри, що лише змінюють вигляд (`page`, `q`,
 * `sort`), ігноруються: після переходу на 2-гу сторінку пункт лишається активним.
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
 * Чи є активним сам пункт або будь-який із вкладених. За цим група в лівому меню розкривається
 * автоматично.
 */
export function containsActiveItem(item: NavItem, pathname: string, search: string): boolean {
    return (
        isNavItemActive(item.to, pathname, search) ||
        (item.children ?? []).some((child) => containsActiveItem(child, pathname, search))
    );
}
