import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';

interface ModalProps {
    open: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

/**
 * Модальне вікно на нативному `<dialog>`: фокус-пастка, закриття по Escape і по кліку на фон
 * дає сам браузер. Елемент з атрибутом `data-autofocus` отримує фокус при відкритті.
 */
export function Modal({ open, title, onClose, children }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }

        if (open && !dialog.open) {
            dialog.showModal();
            // autoFocus від React спрацьовує при монтуванні, коли діалог ще закритий,
            // тому фокус ставимо вручну після showModal().
            dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={handleBackdropClick}
        >
            <div className="modal__header">
                <h2 id={titleId} className="modal__title">
                    {title}
                </h2>
                <button type="button" className="button button--quiet button--icon" aria-label="Close" onClick={onClose}>
                    ×
                </button>
            </div>
            <div className="modal__body">{children}</div>
        </dialog>
    );
}
