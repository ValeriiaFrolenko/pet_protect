import { useParams } from 'react-router-dom';
import { AnimalDetails } from '../features/animal/AnimalDetails';
import { NotFoundPage } from './NotFoundPage';

/** Сторінка `/animals/:animalId`. Для некоректного `id` показує 404. */
export function AnimalPage() {
    const { animalId } = useParams();
    const id = Number(animalId);

    if (!Number.isInteger(id) || id <= 0) {
        return <NotFoundPage />;
    }

    return <AnimalDetails id={id} />;
}
