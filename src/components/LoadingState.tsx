/** Текстовий індикатор завантаження. `role="status"` — ввічливе оголошення для скрінрідерів. */
export function LoadingState() {
    return (
        <p className="state state--loading" role="status">
            Loading...
        </p>
    );
}
