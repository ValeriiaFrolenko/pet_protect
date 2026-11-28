import { useEffect, useState, type FocusEvent, type PointerEvent } from 'react';
import { shiftIndex } from '../lib/slider';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/** Пауза між автоматичними перемиканнями слайдів. */
const AUTOPLAY_MS = 5000;

/**
 * Стан слайдера: поточний слайд, автопрокрутка і її зупинка.
 *
 * Автопрокрутка вимикається, коли:
 * - користувач натиснув «Пауза»;
 * - над слайдером мишка (на дотикових екранах hover не враховується, див. нижче);
 * - у слайдері клавіатурний фокус;
 * - в ОС увімкнено «зменшити рух» (`prefers-reduced-motion`).
 * Це вимоги доступності (WCAG 2.2.2): рухомий вміст має зупинятися за бажанням користувача.
 *
 * @param count - Кількість слайдів.
 * @returns Індекс, команди керування і `containerProps`, які треба розкрити на контейнері слайдера.
 */
export function useSlider(count: number) {
    const reducedMotion = usePrefersReducedMotion();
    const [index, setIndex] = useState(0);
    const [isUserPaused, setIsUserPaused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);

    const isAutoplaying =
        count > 1 && !reducedMotion && !isUserPaused && !isHovered && !hasKeyboardFocus;

    // Таймер перезапускається після кожного кроку, тому ручне перемикання
    // не «з'їдається» автоматичним одразу після кліку.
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

    // Дотикові екрани емулюють hover при тапі й ніколи не «відпускають» його,
    // тому паузу викликає тільки справжня мишка.
    const handlePointer = (hovered: boolean) => (event: PointerEvent) => {
        if (event.pointerType === 'mouse') {
            setIsHovered(hovered);
        }
    };

    // Лише фокус з клавіатури (:focus-visible) ставить на паузу: клік мишкою по кнопці — ні.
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
