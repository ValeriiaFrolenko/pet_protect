import { useEffect, useEffectEvent, type RefObject } from 'react';

/** Чому випадну панель треба закрити. */
export type DismissReason = 'outside' | 'escape';

/**
 * Закриває відкриту випадну панель (дзвіночок, меню користувача), коли користувач
 * клікнув поза нею або натиснув Escape. Поки панель закрита, слухачі не підписані.
 *
 * Причину передаємо в `onDismiss`: після Escape варто повернути фокус на кнопку, що відкрила
 * панель, інакше користувач клавіатури втратить місце на сторінці.
 *
 * @param ref - Контейнер, що містить і кнопку, і панель: клік усередині не закриває.
 * @param isOpen - Чи відкрита панель зараз.
 * @param onDismiss - Закриття; отримує причину.
 */
export function useDismiss(
    ref: RefObject<HTMLElement | null>,
    isOpen: boolean,
    onDismiss: (reason: DismissReason) => void,
) {
    const dismiss = useEffectEvent(onDismiss);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const handlePointerDown = (event: PointerEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                dismiss('outside');
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                dismiss('escape');
            }
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, ref]);
}
