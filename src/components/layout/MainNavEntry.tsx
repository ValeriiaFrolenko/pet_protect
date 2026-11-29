import { useId, useState, type FocusEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import type { NavItem } from '../../app/navigation';
import { isNavItemActive } from '../../lib/navigation';

/**
 * Пункт головного меню. Для пункту з дочірніми елементами поруч із посиланням відображається
 * кнопка розкриття підменю. Підменю відкривається наведенням вказівника (лише на пристроях із
 * hover, див. SCSS), фокусом клавіатури або кнопкою ▾. Закривається клавішею Escape, відведенням
 * вказівника, втратою фокуса або вибором пункту.
 */
export function MainNavEntry({ item }: { item: NavItem }) {
    const submenuId = useId();
    const [isExpanded, setIsExpanded] = useState(false);
    const children = item.children ?? [];
    const hasChildren = children.length > 0;

    const handleBlur = (event: FocusEvent<HTMLLIElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsExpanded(false);
        }
    };

    return (
        <li
            className={isExpanded ? 'main-nav__item main-nav__item--expanded' : 'main-nav__item'}
            onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') {
                    setIsExpanded(false);
                }
            }}
            onBlur={handleBlur}
            onKeyDown={(event) => {
                if (event.key === 'Escape') {
                    setIsExpanded(false);
                }
            }}
        >
            <NavLink className="main-nav__link" to={item.to} end={item.to === '/'}>
                {item.label}
            </NavLink>
            {hasChildren && (
                <>
                    <button
                        type="button"
                        className="main-nav__expand"
                        aria-expanded={isExpanded}
                        aria-controls={submenuId}
                        aria-label={`${item.label} submenu`}
                        onClick={() => setIsExpanded((expanded) => !expanded)}
                    >
                        ▾
                    </button>
                    <SubMenu id={submenuId} items={children} onSelect={() => setIsExpanded(false)} />
                </>
            )}
        </li>
    );
}

interface SubMenuProps {
    id: string;
    items: readonly NavItem[];
    onSelect: () => void;
}

function SubMenu({ id, items, onSelect }: SubMenuProps) {
    const { pathname, search } = useLocation();

    return (
        <ul id={id} className="main-nav__submenu">
            {items.map((child) => (
                <li key={child.to}>
                    <Link
                        className="main-nav__sublink"
                        to={child.to}
                        aria-current={
                            isNavItemActive(child.to, pathname, search) ? 'page' : undefined
                        }
                        onClick={(event) => {
                            // Без blur() фокус на посиланні утримував би підменю відкритим після
                            // переходу.
                            event.currentTarget.blur();
                            onSelect();
                        }}
                    >
                        {child.label}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
