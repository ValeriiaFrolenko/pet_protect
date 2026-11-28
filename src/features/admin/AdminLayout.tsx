import { NavLink, Outlet } from 'react-router-dom';
import { ADMIN_NAV } from '../../app/navigation';

/** Спільна розмітка адмінки: заголовок і вкладки розділів. */
export function AdminLayout() {
    return (
        <section className="admin">
            <h1>Admin</h1>
            <nav className="admin__tabs" aria-label="Admin sections">
                {ADMIN_NAV.map((item) => (
                    // NavLink сам ставить aria-current="page" на активну вкладку, а стиль кнопки це використовує.
                    <NavLink key={item.to} to={item.to} className="button button--option">
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <Outlet />
        </section>
    );
}
