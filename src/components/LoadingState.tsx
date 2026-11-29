/**
 * Текстовий індикатор завантаження. `role="status"` повідомляє про нього скрінрідер без
 * переривання поточного озвучення.
 */
export function LoadingState() {
    return (
        <p className="state state--loading" role="status">
            Loading...
        </p>
    );
}
