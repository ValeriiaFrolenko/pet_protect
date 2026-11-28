import { Link } from 'react-router-dom';
import { ConfirmButton } from '../../components/ConfirmButton';
import { formatAge, formatStatus } from '../../lib/format';
import type { Animal } from '../../types/animal';

interface AnimalsTableProps {
    animals: readonly Animal[];
    /** `id` тварини, яку видаляють просто зараз, щоб заблокувати лише її кнопку. */
    deletingId: number | null;
    onEdit: (animal: Animal) => void;
    onDelete: (animal: Animal) => void;
}

/**
 * Таблиця тварин в адмінці: фото, основні поля та дії «Редагувати» / «Видалити».
 * Таблиця тільки відображає дані; стан сторінки і запити лишаються у батьківського компонента.
 * Обгортка `admin__table-wrap` дає горизонтальну прокрутку лише всередині таблиці,
 * тож на вузьких екранах не з'являється горизонтального скролу всієї сторінки.
 */
export function AnimalsTable({ animals, deletingId, onEdit, onDelete }: AnimalsTableProps) {
    return (
        <div className="admin__table-wrap">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th scope="col">Photo</th>
                        <th scope="col">Name</th>
                        <th scope="col">Species</th>
                        <th scope="col">Age</th>
                        <th scope="col">Status</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {animals.map((animal) => (
                        <tr key={animal.id}>
                            <td>
                                <img
                                    className="admin-table__thumb"
                                    src={animal.photo_url}
                                    alt=""
                                    width={48}
                                    height={48}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </td>
                            <td>
                                <Link to={`/animals/${animal.id}`}>{animal.name}</Link>
                            </td>
                            <td>{animal.species}</td>
                            <td>{formatAge(animal.age_months)}</td>
                            <td>{formatStatus(animal.status)}</td>
                            <td>
                                <div className="admin-table__actions">
                                    <button
                                        type="button"
                                        className="button"
                                        onClick={() => onEdit(animal)}
                                    >
                                        Edit
                                    </button>
                                    <ConfirmButton
                                        label="Delete"
                                        pendingLabel="Deleting..."
                                        isPending={deletingId === animal.id}
                                        title={`Delete ${animal.name}?`}
                                        description="The animal, its adoption requests and its sponsorships will be deleted. This cannot be undone."
                                        confirmLabel="Delete"
                                        dismissLabel="Keep"
                                        onConfirm={() => onDelete(animal)}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
