import { useEffect, useState, type FocusEvent, type PointerEvent } from 'react';
import { shiftIndex } from '../lib/slider';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/** Інтервал автоматичного перемикання слайдів. */
const AUTOPLAY_MS = 5000;

/**
 * Керує поточним слайдом та автопрокручуванням.
 *
 * Автопрокручування зупиняється, коли:
 * - користувач увімкнув паузу;
 * - вказівник миші перебуває над слайдером;
 * - клавіатурний фокус перебуває в слайдері;
 * - в ОС увімкнено зменшення руху (`prefers-reduced-motion`).
 *
 * Можливість зупинити рухомий вміст відповідає критерію WCAG 2.2.2.
 *
 * @param count - Кількість слайдів.
 * @returns Поточний індекс, функції керування та `containerProps` для контейнера слайдера.
 */
export function useSlider(count: number) {
    const reducedMotion = usePrefersReducedMotion();
    const [index, setIndex] = useState(0);
    const [isUserPaused, setIsUserPaused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);

    const isAutoplaying =
        count > 1 && !reducedMotion && !isUserPaused && !isHovered && !hasKeyboardFocus;

    // Таймер перезапускається після кожної зміни слайда, тому після ручного перемикання відлік
    // починається заново.
    useEffect(() => {
        if (!isAutoplaying) {
            return;
        }

        const timer = window.setTimeout(() => {
            setIndex((current) => shiftIndex(current, 1, count));
        }, AUTOPLAY_MS);

        return () => window.clearTimeout(timer);
    }, [index, isAutoplaying, count]);

    const shift = (delta: number) => setIndex((current) => shiftIndex(current, delta, count));

    // Сенсорні екрани емулюють hover після дотику й не завжди його скасовують, тому паузу викликає
    // лише вказівник миші.
    const handlePointer = (hovered: boolean) => (event: PointerEvent) => {
        if (event.pointerType === 'mouse') {
            setIsHovered(hovered);
        }
    };

    // Паузу вмикає лише клавіатурний фокус (:focus-visible), а не клік мишею.
    const handleFocus = (event: FocusEvent<HTMLElement>) => {
        setHasKeyboardFocus(event.target.matches(':focus-visible'));
    };

    const handleBlur = (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
            setHasKeyboardFocus(false);
        }
    };

    return {
        index,
        setIndex,
        shift,
        isAutoplaying,
        isUserPaused,
        toggleUserPause: () => setIsUserPaused((paused) => !paused),
        canPause: !reducedMotion,
        containerProps: {
            onPointerEnter: handlePointer(true),
            onPointerLeave: handlePointer(false),
            onFocus: handleFocus,
            onBlur: handleBlur,
        },
    };
}
