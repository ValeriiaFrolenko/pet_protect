import { useId, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { ADMIN_MENU_ITEM, MAIN_NAV } from '../../app/navigation';
import { SIDE_NAV } from '../../app/sideNavigation';
import { useIsAdmin } from '../../hooks/useIsAdmin';
import { MainNavEntry } from './MainNavEntry';
import { SideNavItem } from './SideNavItem';

/**
 * Головне горизонтальне меню сайту з підменю. На вузьких екранах згортається в кнопку «Menu»;
 * у відкритій панелі підменю й дерево каталогу (те саме, що ліва колонка `SideNav` на десктопі)
 * згорнуті за замовчуванням і розкриваються по тапу, тому панель коротка.
 * Пункт «Admin» додається лише для адміністраторів.
 */
export function MainNav() {
    const listId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const { isAdmin } = useIsAdmin();
    const { pathname, search } = useLocation();
    const items = isAdmin ? [...MAIN_NAV, ADMIN_MENU_ITEM] : MAIN_NAV;

    const handleListClick = (event: MouseEvent<HTMLUListElement>) => {
        if (event.target instanceof Element && event.target.closest('a')) {
            setIsOpen(false);
        }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Escape') {
            setIsOpen(false);
        }
    };

    return (
        <nav aria-label="Main" onKeyDown={handleKeyDown}>
            <button
                type="button"
                className="button main-nav__toggle"
                aria-expanded={isOpen}
                aria-controls={listId}
                onClick={() => setIsOpen((open) => !open)}
            >
                {/* «Гамбургер», а коли меню відкрите — хрестик. Іконка декоративна. */}
                <svg className="main-nav__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d={isOpen ? 'M3 3L13 13M13 3L3 13' : 'M2 4H14M2 8H14M2 12H14'} />
                </svg>
                <span className="main-nav__toggle-text">Menu</span>
            </button>
            <ul
                id={listId}
                className={isOpen ? 'main-nav main-nav--open' : 'main-nav'}
                onClick={handleListClick}
            >
                {items.map((item) => (
                    <MainNavEntry key={item.to} item={item} />
                ))}
                {/* Лише в мобільній панелі (на десктопі це ліва колонка). */}
                <li className="main-nav__catalog">
                    {/* Нативний <details>: за замовчуванням згорнутий, без власного стану в React. */}
                    <details>
                        <summary className="main-nav__catalog-title">Catalog</summary>
                        <ul className="side-nav__list">
                            {SIDE_NAV.map((item) => (
                                <SideNavItem
                                    key={item.label}
                                    item={item}
                                    depth={0}
                                    pathname={pathname}
                                    search={search}
                                />
                            ))}
                        </ul>
                    </details>
                </li>
            </ul>
        </nav>
    );
}
