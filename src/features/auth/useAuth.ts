import { useContext } from 'react';
import { AuthContext } from './AuthContext';

/**
 * Повертає поточного користувача і стан завантаження сесії. Кидає помилку поза `AuthProvider`,
 * щоб неправильне використання помічали одразу.
 */
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return context;
}
