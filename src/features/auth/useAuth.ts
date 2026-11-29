import { useContext } from 'react';
import { AuthContext } from './AuthContext';

/**
 * Повертає поточного користувача та стан завантаження сесії. Поза `AuthProvider` генерує помилку,
 * щоб неправильне використання виявлялося одразу.
 */
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return context;
}
