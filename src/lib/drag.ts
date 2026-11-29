/** Зміщення або координати точки в пікселях. */
export interface Offset {
    x: number;
    y: number;
}

/** Мінімальна відстань у пікселях, після якої рух вказівника вважається перетягуванням. */
export const DRAG_THRESHOLD_PX = 5;

/** Визначає, чи є рух вказівника перетягуванням, а не кліком. */
export function isDragMovement(from: Offset, to: Offset): boolean {
    return Math.hypot(to.x - from.x, to.y - from.y) > DRAG_THRESHOLD_PX;
}

/** Обмежує число проміжком `[min, max]`. */
export function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
}
