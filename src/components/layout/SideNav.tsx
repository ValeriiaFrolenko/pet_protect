import { useId } from 'react';
import { useLocation } from 'react-router-dom';
import { SIDE_NAV } from '../../app/sideNavigation';
import { useStoredFlag } from '../../hooks/useStoredFlag';
import { SideNavItem } from './SideNavItem';

/**
 * Ліве багаторівневе меню каталогу: «All animals» → статус → вид тварини.
 * Показується лише на широких екранах (від 64rem), колонкою завширшки 256 px, яку можна
 * згорнути (вибір зберігається в localStorage). На телефонах те саме дерево лежить усередині
 * кнопки «Menu» (див. `MainNav`), щоб не займати окремий рядок над контентом.
 * Прокручується лише сама панель.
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
                aria-label={isCollapsed ? 'Show animal menu' : 'Hide animal menu'}
                title={isCollapsed ? 'Show animal menu' : 'Hide animal menu'}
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
