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

    if (isLoading) {
        return null;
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
