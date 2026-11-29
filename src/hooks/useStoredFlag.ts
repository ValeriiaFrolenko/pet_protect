import { useState } from 'react';

function readFlag(key: string): boolean {
    try {
        return window.localStorage.getItem(key) === 'true';
    } catch {
        return false;
    }
}

/**
 * Булеве налаштування інтерфейсу, що зберігається в `localStorage` (наприклад, приховування
 * банера). Якщо сховище недоступне, значення діє до перезавантаження сторінки.
 *
 * @param key - Ключ у `localStorage`.
 * @returns Пара `[значення, функція перемикання]`.
 */
export function useStoredFlag(key: string) {
    const [value, setValue] = useState(() => readFlag(key));

    const toggle = () => {
        const next = !value;
        setValue(next);

        try {
            window.localStorage.setItem(key, String(next));
        } catch {
            // Налаштування необов'язкове, тому помилка доступу до сховища ігнорується.
        }
    };

    return [value, toggle] as const;
}
