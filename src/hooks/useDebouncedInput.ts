import { useEffect, useEffectEvent, useState } from 'react';

const DEFAULT_DELAY_MS = 300;

/**
 * Хук для поля пошуку: зберігає локальну чернетку тексту, тож набирання лишається миттєвим,
 * а наверх (в URL, у запит) значення передається через `delayMs` після останнього символу.
 * Це «debounce»: без нього кожна літера перераховувала б увесь список.
 * Якщо зовнішнє `value` змінилося (наприклад, фільтри скинули), чернетка наздоганяє його.
 *
 * @param value - Поточне «офіційне» значення (з URL).
 * @param onCommit - Викликається, коли користувач на `delayMs` припинив друкувати.
 * @param delayMs - Затримка в мілісекундах, за замовчуванням 300.
 * @returns Пара `[чернетка, змінитиЧернетку]`, як у `useState`.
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
