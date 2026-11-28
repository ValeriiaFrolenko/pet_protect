/** Зсув або точка в пікселях. */
export interface Offset {
    x: number;
    y: number;
}

/** Рух вказівника менший за цю відстань (у пікселях) вважається кліком, а не перетягуванням. */
export const DRAG_THRESHOLD_PX = 5;

/** Чи пройшов вказівник достатньо далеко, щоб вважати це перетягуванням, а не кліком. */
export function isDragMovement(from: Offset, to: Offset): boolean {
    return Math.hypot(to.x - from.x, to.y - from.y) > DRAG_THRESHOLD_PX;
}

/** Обмежує число проміжком `[min, max]`. */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}
