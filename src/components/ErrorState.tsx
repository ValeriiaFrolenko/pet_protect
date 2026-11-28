interface ErrorStateProps {
    message: string;
    onRetry: () => void;
}

/**
 * Повідомлення про помилку завантаження з кнопкою «Retry». `role="alert"` змушує скрінрідер
 * озвучити його одразу.
 */
export function ErrorState({ message, onRetry }: ErrorStateProps) {
    return (
        <div className="state state--error" role="alert">
            <p>{message}</p>
            <button type="button" className="button" onClick={onRetry}>
                Retry
            </button>
        </div>
    );
}
