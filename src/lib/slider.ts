/**
 * Зсуває індекс по колу: після останнього йде перший, перед першим — останній. Безпечна для
 * `count <= 0`.
 */
export function shiftIndex(current: number, delta: number, count: number): number {
    if (count <= 0) {
        return 0;
    }

    return (((current + delta) % count) + count) % count;
}
