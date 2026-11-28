import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { RequireAuth } from './features/account/RequireAuth';
import { AdminLayout } from './features/admin/AdminLayout';
import { AdminRoute } from './features/admin/AdminRoute';
import { lazyNamed } from './lib/lazyNamed';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Головна, 404 і «охоронці» маршрутів (RequireAuth, AdminRoute) крихітні й потрібні одразу,
// тому підключені статично: так не виникає ланцюжка з кількох послідовних завантажень чанків.
// Решта сторінок завантажується за потреби, тож початковий бандл не містить ні каталогу,
// ні адмінки (форми, таблиці).
const CatalogPage = lazyNamed(() => import('./pages/CatalogPage'), 'CatalogPage');
const AnimalPage = lazyNamed(() => import('./pages/AnimalPage'), 'AnimalPage');
const EventsPage = lazyNamed(() => import('./pages/EventsPage'), 'EventsPage');
const GalleryPage = lazyNamed(() => import('./pages/GalleryPage'), 'GalleryPage');
const ContactsPage = lazyNamed(() => import('./pages/ContactsPage'), 'ContactsPage');
const MyRequestsPage = lazyNamed(
    () => import('./pages/account/MyRequestsPage'),
    'MyRequestsPage',
);

// Сторінки адмінки потрібні лише адміністраторам, тому кожна — окремий чанк.
const AdminAnimalsPage = lazyNamed(
    () => import('./pages/admin/AdminAnimalsPage'),
    'AdminAnimalsPage',
);
const AdminEventsPage = lazyNamed(
    () => import('./pages/admin/AdminEventsPage'),
    'AdminEventsPage',
);
const AdminRequestsPage = lazyNamed(
    () => import('./pages/admin/AdminRequestsPage'),
    'AdminRequestsPage',
);

/**
 * Схема маршрутів застосунку. Усі сторінки рендеряться всередині `Layout`
 * (шапка, меню, хлібні крихти), а `Suspense` для lazy-сторінок розташований у ньому.
 */
function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="animals" element={<CatalogPage />} />
                <Route path="animals/:animalId" element={<AnimalPage />} />
                <Route path="events" element={<EventsPage />} />
                <Route path="gallery" element={<GalleryPage />} />
                <Route path="contacts" element={<ContactsPage />} />
                <Route path="account" element={<RequireAuth />}>
                    <Route path="requests" element={<MyRequestsPage />} />
                </Route>
                <Route path="admin" element={<AdminRoute />}>
                    <Route element={<AdminLayout />}>
                        <Route index element={<Navigate to="animals" replace />} />
                        <Route path="animals" element={<AdminAnimalsPage />} />
                        <Route path="events" element={<AdminEventsPage />} />
                        <Route path="requests" element={<AdminRequestsPage />} />
                    </Route>
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;
