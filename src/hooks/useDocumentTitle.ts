import { useEffect } from 'react';
import { SHELTER } from '../app/shelter';

/**
 * Встановлює заголовок вкладки у форматі «Назва сторінки · Назва притулку». Без аргументу
 * використовується лише назва притулку.
 */
export function useDocumentTitle(title?: string): void {
    useEffect(() => {
        document.title = title ? `${title} · ${SHELTER.name}` : SHELTER.name;
    }, [title]);
}
