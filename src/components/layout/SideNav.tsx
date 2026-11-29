import { useId } from 'react';
import { useLocation } from 'react-router-dom';
import { SIDE_NAV } from '../../app/sideNavigation';
import { useStoredFlag } from '../../hooks/useStoredFlag';
import { SideNavItem } from './SideNavItem';

/**
 * Бічне меню каталогу на три рівні: «All animals», статус, вид тварини. Відображається на екранах
 * від 64rem колонкою завширшки 256px, яку можна згорнути (вибір зберігається в localStorage). На
 * телефонах те саме дерево розміщене в панелі кнопки «Menu» (див. `MainNav`). Прокручується лише
 * панель меню.
 */
export function SideNav() {
    const { pathname, search } = useLocation();
    const panelId = useId();
    const [isCollapsed, toggleCollapsed] = useStoredFlag('pet-protect.side-nav-collapsed');

    return (
        <aside className={isCollapsed ? 'side-nav side-nav--collapsed' : 'side-nav'}>
            <button
                type="button"
                className="side-nav__collapse"
                aria-expanded={!isCollapsed}
                aria-controls={panelId}
                aria-label={isCollapsed ? 'Show animal menu' : 'Hide menu for animals'}
                title={isCollapsed ? 'Show animal menu' : 'Hide menu for animals'}
                onClick={toggleCollapsed}
            >
                {isCollapsed ? '»' : '« Hide menu'}
            </button>
            <nav id={panelId} aria-label="Catalog" className="side-nav__panel">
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
            </nav>
        </aside>
    );
}
