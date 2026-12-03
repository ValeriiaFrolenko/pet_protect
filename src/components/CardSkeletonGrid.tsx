/**
 * Список заповнювачів карток. Повторює розмітку й класи справжньої картки тварини, тому її висота
 * збігається з висотою готової картки, а макет не зміщується після отримання даних.
 */
export function SkeletonCardList({ count }: { count: number }) {
    return (
        <ul className="catalog__grid" aria-hidden="true">
            {Array.from({ length: count }, (_, index) => (
                <li key={index}>
                    <div className="animal-card__link">
                        <div className="animal-card skeleton-card">
                            <div className="animal-card__photo" />
                            <div className="animal-card__body">
                                <h3 className="animal-card__name">&nbsp;</h3>
                                <p className="animal-card__meta">&nbsp;</p>
                                <span className="status">&nbsp;</span>
                            </div>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}

/** Заповнювачі карток на час завантаження, з повідомленням для скрінрідерів. */
export function CardSkeletonGrid({ count = 8 }: { count?: number }) {
    return (
        <div role="status">
            <span className="visually-hidden">Loading...</span>
            <SkeletonCardList count={count} />
        </div>
    );
}
