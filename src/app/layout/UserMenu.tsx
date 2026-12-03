import { NotificationBell } from '../../features/notifications/NotificationBell';
import { AccountMenu } from '../../features/auth/AccountMenu';
import { SignInButton } from '../../features/auth/SignInButton';
import { useAuth } from '../../features/auth/useAuth';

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
