import type { AnimalListItem } from '../../types/animal';
import { AnimalCard } from '../animal/AnimalCard';

/** Кількість перших карток, фото яких завантажується без відкладення. */
const PRIORITY_COUNT = 4;

/** Сітка карток тварин. Фото першого ряду завантажуються одразу, решта відкладено. */
export function CatalogGrid({ animals }: { animals: readonly AnimalListItem[] }) {
    return (
        <ul className="catalog__grid">
            {animals.map((animal, index) => (
                <li key={animal.id}>
                    <AnimalCard animal={animal} priority={index < PRIORITY_COUNT} />
                </li>
            ))}
        </ul>
    );
}
