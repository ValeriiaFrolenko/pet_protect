import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/**
 * Повідомлення «не знайдено» з посиланнями на каталог і головну. Використовується сторінкою 404
 * та сторінкою тварини, коли запис відсутній.
 */
export function NotFound() {
    useDocumentTitle('Page not found');

    return (
        <section className="not-found">
            <h1>Page not found</h1>
            <p>The address may be wrong, or the page has been removed.</p>
            <div className="not-found__actions">
                <Link className="button button--primary" to="/animals">
                    Browse animals
                </Link>
                <Link className="button" to="/">
                    Go home
                </Link>
            </div>
        </section>
    );
}
