import { Link } from 'react-router-dom';
import { formatAge, formatStatus } from '../../lib/format';
import type { AnimalListItem } from '../../types/animal';

/**
 * Картка тварини в каталозі та на головній: фото 300×300, ім'я, вік, порода і статус. Уся картка є
 * посиланням на сторінку тварини.
 *
 * @param priority - Для карток, видимих без прокручування: фото завантажується одразу з високим
 * пріоритетом замість відкладеного завантаження.
 */
export function AnimalCard({
    animal,
    priority = false,
}: {
    animal: AnimalListItem;
    priority?: boolean;
}) {
    return (
        <Link className="animal-card__link" to={`/animals/${animal.id}`}>
            <article className="animal-card">
                <img
                    className="animal-card__photo"
                    src={animal.photo_url}
                    alt=""
                    width={300}
                    height={300}
                    loading={priority ? 'eager' : 'lazy'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    decoding="async"
                />
                <div className="animal-card__body">
                    <h3 className="animal-card__name">{animal.name}</h3>
                    <p className="animal-card__meta">
                        {formatAge(animal.age_months)} · {animal.breed ?? 'Unknown breed'}
                    </p>
                    <span className={`status status--${animal.status}`}>
                        {formatStatus(animal.status)}
                    </span>
                </div>
            </article>
        </Link>
    );
}
