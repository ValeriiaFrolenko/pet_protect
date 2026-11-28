import type { ReactNode } from 'react';
import { useDraggable } from '../../hooks/useDraggable';

/** Картка, яку можна перетягувати мишкою в межах `.friend-board`. */
export function DraggableCard({ children }: { children: ReactNode }) {
    const { offset, isDragging, handlers } = useDraggable('.friend-board');

    return (
        <li
            className={isDragging ? 'friend-board__item is-dragging' : 'friend-board__item'}
            style={{ translate: `${offset.x}px ${offset.y}px` }}
            // Нативне перетягування посилання чи картинки перехопило б керування вказівником.
            onDragStart={(event) => event.preventDefault()}
            {...handlers}
        >
            {children}
        </li>
    );
}
