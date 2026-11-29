import { Link } from 'react-router-dom';
import { ConfirmButton } from '../../components/ConfirmButton';
import { formatAge, formatStatus } from '../../lib/format';
import type { AdminAnimal } from '../../types/animal';

interface AnimalsTableProps {
    animals: readonly AdminAnimal[];
    /** `id` тварини, яку зараз архівують або відновлюють. Блокується лише її кнопка. */
    pendingId: number | null;
    onEdit: (animal: AdminAnimal) => void;
    onSetArchived: (animal: AdminAnimal, isArchived: boolean) => void;
}

/**
 * Таблиця тварин в адмін-панелі: фото, основні поля та дії редагування, архівування й відновлення.
 * Компонент лише відображає дані; станом і запитами керує батьківський компонент. Обгортка
 * `admin__table-wrap` обмежує горизонтальне прокручування межами таблиці.
 */
export function AnimalsTable({ animals, pendingId, onEdit, onSetArchived }: AnimalsTableProps) {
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
                                {animal.archived_at === null ? (
                                    <Link to={`/animals/${animal.id}`}>{animal.name}</Link>
                                ) : (
                                    animal.name
                                )}
                            </td>
                            <td>{animal.species}</td>
                            <td>{formatAge(animal.age_months)}</td>
                            <td>
                                {animal.archived_at === null ? formatStatus(animal.status) : 'Archived'}
                            </td>
                            <td>
                                <div className="admin-table__actions">
                                    {animal.archived_at === null ? (
                                        <>
                                            <button
                                                type="button"
                                                className="button"
                                                onClick={() => onEdit(animal)}
                                            >
                                                Edit
                                            </button>
                                            <ConfirmButton
                                                label="Archive"
                                                pendingLabel="Archiving..."
                                                isPending={pendingId === animal.id}
                                                title={`Archive ${animal.name}?`}
                                                description="The animal will be hidden from the site and its active sponsorships will be cancelled. The history is kept."
                                                confirmLabel="Archive"
                                                dismissLabel="Keep"
                                                onConfirm={() => onSetArchived(animal, true)}
                                            />
                                        </>
                                    ) : (
                                        <button
                                            type="button"
                                            className="button"
                                            disabled={pendingId === animal.id}
                                            onClick={() => onSetArchived(animal, false)}
                                        >
                                            Restore
                                        </button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
