import { useEffect, useEffectEvent, useState } from 'react';

const DEFAULT_DELAY_MS = 300;

/**
 * Керує полем пошуку із затримкою (debounce). Локальне значення оновлюється миттєво, а зовнішнє
 * через `delayMs` після останньої зміни, щоб не перераховувати список після кожного символу. Якщо
 * зовнішнє `value` змінюється (наприклад, після скидання фільтрів), локальне синхронізується з
 * ним.
 *
 * @param value - Поточне зовнішнє значення (з URL).
 * @param onCommit - Викликається після паузи у введенні тривалістю `delayMs`.
 * @param delayMs - Затримка в мілісекундах, за замовчуванням 300.
 * @returns Пара `[локальне значення, функція зміни]`, як у `useState`.
 */
export function useDebouncedInput(
    value: string,
    onCommit: (value: string) => void,
    delayMs = DEFAULT_DELAY_MS,
) {
    const [draft, setDraft] = useState(value);
    const [syncedValue, setSyncedValue] = useState(value);
    const commit = useEffectEvent(onCommit);

    if (value !== syncedValue) {
        setSyncedValue(value);
        setDraft(value);
    }

    useEffect(() => {
        if (draft === value) {
            return;
        }

        const timer = window.setTimeout(() => commit(draft), delayMs);
        return () => window.clearTimeout(timer);
    }, [draft, value, delayMs]);

    return [draft, setDraft] as const;
}
