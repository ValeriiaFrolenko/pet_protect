import { createContext } from 'react';
import type { User } from '@supabase/supabase-js';

/** Поточний користувач (або `null`) та ознака, що початковий стан сесії ще визначається. */
export interface AuthContextValue {
    user: User | null;
    isLoading: boolean;
}

/** Контекст авторизації. Для доступу використовуйте хук `useAuth`. */
export const AuthContext = createContext<AuthContextValue | null>(null);
