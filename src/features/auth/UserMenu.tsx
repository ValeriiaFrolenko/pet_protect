import { NotificationBell } from '../notifications/NotificationBell';
import { AccountMenu } from './AccountMenu';
import { SignInButton } from './SignInButton';
import { useAuth } from './useAuth';

/**
 * Блок користувача в шапці: гість бачить кнопку входу, авторизований користувач бачить сповіщення
 * та меню акаунта (`AccountMenu`).
 */
export function UserMenu() {
    const { user, isLoading } = useAuth();

    // Порожній блок резервує висоту, щоб панель не зміщувала вміст після визначення сесії.
    if (isLoading) {
        return <div className="user-menu" />;
    }

    if (!user) {
        return (
            <div className="user-menu">
                <SignInButton />
            </div>
        );
    }

    return (
        <div className="user-menu">
            <NotificationBell />
            <AccountMenu user={user} />
        </div>
    );
}
