import { useId, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { ADMIN_MENU_ITEM, MAIN_NAV } from '../../app/navigation';
import { useIsAdmin } from '../../hooks/useIsAdmin';
import { MainNavEntry } from './MainNavEntry';

/**
 * Головне горизонтальне меню сайту з підменю. На вузьких екранах згортається в кнопку «Menu».
 * Пункт «Admin» додається лише для адміністраторів.
 */
export function MainNav() {
    const listId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const { isAdmin } = useIsAdmin();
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
                Menu
            </button>
            <ul
                id={listId}
                className={isOpen ? 'main-nav main-nav--open' : 'main-nav'}
                onClick={handleListClick}
            >
                {items.map((item) => (
                    <MainNavEntry key={item.to} item={item} />
                ))}
            </ul>
        </nav>
    );
}
