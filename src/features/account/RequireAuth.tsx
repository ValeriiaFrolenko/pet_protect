import { Outlet } from 'react-router-dom';
import { LoadingState } from '../../components/LoadingState';
import { SignInButton } from '../auth/SignInButton';
import { useAuth } from '../auth/useAuth';

/** Маршрут лише для авторизованих: показує сторінку входу, поки користувач не ввійшов. */
export function RequireAuth() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <LoadingState />;
    }

    if (!user) {
        return (
            <section className="state">
                <h1>Sign in required</h1>
                <p>Sign in to continue.</p>
                <SignInButton className="button button--primary" />
            </section>
        );
    }

    return <Outlet />;
}
