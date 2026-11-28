/**
 * Запасний екран, якщо сторінка впала з помилкою або не вдалося завантажити її чанк
 * (наприклад, після нового релізу).
 */
export function PageCrash() {
    return (
        <div className="state state--error" role="alert">
            <p>Something went wrong on this page.</p>
            <button type="button" className="button" onClick={() => window.location.reload()}>
                Reload
            </button>
        </div>
    );
}
