import { useEffect } from 'react';
import { SHELTER } from '../app/shelter';

/** Встановлює заголовок вкладки: «Назва · Притулок». Без аргумента — лише назва притулку. */
export function useDocumentTitle(title?: string): void {
    useEffect(() => {
        document.title = title ? `${title} · ${SHELTER.name}` : SHELTER.name;
    }, [title]);
}
