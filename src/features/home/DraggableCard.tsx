import type { ReactNode } from 'react';
import { useDraggable } from '../../hooks/useDraggable';

/** Картка, яку можна перетягувати вказівником у межах `.friend-board`. */
export function DraggableCard({ children }: { children: ReactNode }) {
    const { offset, isDragging, handlers } = useDraggable('.friend-board');

    return (
        <li
            className={isDragging ? 'friend-board__item is-dragging' : 'friend-board__item'}
            style={{ translate: `${offset.x}px ${offset.y}px` }}
            // Вимикає нативне перетягування посилань і зображень, яке перехоплює події вказівника.
            onDragStart={(event) => event.preventDefault()}
            {...handlers}
        >
            {children}
        </li>
    );
}
