import { NotificationBell } from '../notifications/NotificationBell';
import { AccountMenu } from './AccountMenu';
import { SignInButton } from './SignInButton';
import { useAuth } from './useAuth';

/**
 * Блок користувача в шапці. Гість бачить кнопку входу, користувач, що увійшов, — дзвіночок
 * сповіщень і меню акаунта (`AccountMenu`).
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
