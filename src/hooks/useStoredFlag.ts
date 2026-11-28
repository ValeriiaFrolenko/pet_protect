import { useState } from 'react';

function readFlag(key: string): boolean {
    try {
        return window.localStorage.getItem(key) === 'true';
    } catch {
        return false;
    }
}

/**
 * Булеве налаштування інтерфейсу, яке пам'ятається в `localStorage` цього браузера
 * (наприклад, «сховати банер»). Якщо сховище заблоковане, налаштування працює
 * до перезавантаження сторінки.
 *
 * @param key - Ключ у `localStorage`.
 * @returns Пара `[значення, перемкнути]`.
 */
export function useStoredFlag(key: string) {
    const [value, setValue] = useState(() => readFlag(key));

    const toggle = () => {
        const next = !value;
        setValue(next);

        try {
            window.localStorage.setItem(key, String(next));
        } catch {
            // Налаштування необов'язкове, тому збій сховища ігноруємо.
        }
    };

    return [value, toggle] as const;
}
