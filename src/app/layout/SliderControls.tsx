interface SliderControlsProps {
    count: number;
    index: number;
    isUserPaused: boolean;
    /**
     * Чи показувати кнопку паузи. Якщо в ОС увімкнено зменшення руху, автопрокручування вимкнене й
     * кнопка не потрібна.
     */
    canPause: boolean;
    onShift: (delta: number) => void;
    onSelect: (index: number) => void;
    onTogglePause: () => void;
}

function PlaybackIcon({ isPaused }: { isPaused: boolean }) {
    return (
        <svg className="slider__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d={isPaused ? 'M4 2L14 8L4 14Z' : 'M3 2H6.5V14H3ZM9.5 2H13V14H9.5Z'} />
        </svg>
    );
}

/** Панель керування слайдером: стрілки, індикатори слайдів і пауза. */
export function SliderControls({
    count,
    index,
    isUserPaused,
    canPause,
    onShift,
    onSelect,
    onTogglePause,
}: SliderControlsProps) {
    const playbackLabel = isUserPaused ? 'Play slideshow' : 'Pause slideshow';

    return (
        <div className="slider__bar">
            <button
                type="button"
                className="slider__control"
                aria-label="Previous slide"
                onClick={() => onShift(-1)}
            >
                ‹
            </button>
            {Array.from({ length: count }, (_, slideIndex) => (
                <button
                    key={slideIndex}
                    type="button"
                    className="slider__dot"
                    aria-label={`Go to slide ${slideIndex + 1}`}
                    aria-current={slideIndex === index}
                    onClick={() => onSelect(slideIndex)}
                />
            ))}
            <button
                type="button"
                className="slider__control"
                aria-label="Next slide"
                onClick={() => onShift(1)}
            >
                ›
            </button>

            {canPause && (
                <button
                    type="button"
                    className="slider__control"
                    aria-label={playbackLabel}
                    title={playbackLabel}
                    onClick={onTogglePause}
                >
                    <PlaybackIcon isPaused={isUserPaused} />
                </button>
            )}
        </div>
    );
}
