import { createContext } from 'react';
import type { User } from '@supabase/supabase-js';

/** Поточний користувач (або `null`) і ознака, що початковий стан сесії ще визначається. */
export interface AuthContextValue {
    user: User | null;
    isLoading: boolean;
}

/** Контекст авторизації. Використовуйте хук `useAuth`, а не сам контекст. */
export const AuthContext = createContext<AuthContextValue | null>(null);
