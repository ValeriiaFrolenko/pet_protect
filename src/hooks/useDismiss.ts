import { useEffect, useEffectEvent, type RefObject } from 'react';

/** Причина закриття випадної панелі. */
export type DismissReason = 'outside' | 'escape';

/**
 * Закриває випадну панель (сповіщення, меню акаунта) після кліку поза нею або натискання Escape.
 * Доки панель закрита, обробники подій не підключені.
 *
 * Причина передається в `onDismiss`: після Escape фокус потрібно повернути на кнопку, що відкрила
 * панель, щоб користувач клавіатури не втратив позицію на сторінці.
 *
 * @param ref - Контейнер із кнопкою та панеллю; кліки всередині нього не закривають панель.
 * @param isOpen - Чи відкрита панель.
 * @param onDismiss - Закриває панель і отримує причину закриття.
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
