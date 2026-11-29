import { NavLink, Outlet } from 'react-router-dom';
import { ADMIN_NAV } from '../../app/navigation';

/** Спільний макет адмін-панелі: заголовок і вкладки розділів. */
export function AdminLayout() {
    return (
        <section className="admin">
            <h1>Admin</h1>
            <nav className="admin__tabs" aria-label="Admin sections">
                {ADMIN_NAV.map((item) => (
                    // NavLink автоматично додає aria-current="page" активній вкладці, на це
                    // спираються стилі.
                    <NavLink key={item.to} to={item.to} className="button button--option">
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <Outlet />
        </section>
    );
}
