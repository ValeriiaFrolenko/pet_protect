/**
 * Резервний екран для помилки рендерингу сторінки або невдалого завантаження її чанка (наприклад,
 * після нового релізу).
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
