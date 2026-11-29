import { useDeferredValue, useMemo, useState } from 'react';
import { ErrorState } from '../../components/ErrorState';
import { LoadingState } from '../../components/LoadingState';
import { Modal } from '../../components/Modal';
import { Pagination } from '../../components/Pagination';
import { filterAnimals } from '../../features/admin/adminFilters';
import { AnimalForm } from '../../features/admin/AnimalForm';
import { AnimalsTable } from '../../features/admin/AnimalsTable';
import { describeAdminError } from '../../features/admin/errorMessages';
import { useAdminAnimals, useSetAnimalArchived } from '../../hooks/useAdminAnimals';
import { paginate } from '../../lib/paginate';
import type { Animal } from '../../types/animal';

type Editing = Animal | 'new' | null;

/** Керування тваринами: пошук, пагінація, створення, редагування, архівування та відновлення. */
export function AdminAnimalsPage() {
    const { data, isPending, isError, error, refetch } = useAdminAnimals();
    const setArchived = useSetAnimalArchived();
    const [editing, setEditing] = useState<Editing>(null);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const deferredSearch = useDeferredValue(search);

    const visible = useMemo(() => filterAnimals(data ?? [], deferredSearch), [data, deferredSearch]);
    const paged = paginate(visible, page);
    const close = () => setEditing(null);

    if (isPending) {
        return <LoadingState />;
    }

    if (isError && !data) {
        return <ErrorState message={error.message} onRetry={() => void refetch()} />;
    }

    return (
        <>
            <div className="admin__toolbar">
                <label className="field">
                    <span className="field__label">Search</span>
                    <input
                        className="field__control"
                        type="search"
                        placeholder="Name or breed"
                        value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setPage(1);
                        }}
                    />
                </label>
                <button type="button" className="button button--primary" onClick={() => setEditing('new')}>
                    Add animal
                </button>
            </div>

            {setArchived.isError && (
                <p className="field__error" role="alert">
                    {describeAdminError(setArchived.error)}
                </p>
            )}

            {paged.total === 0 ? (
                <p className="state state--empty">No animals found.</p>
            ) : (
                <AnimalsTable
                    animals={paged.items}
                    pendingId={setArchived.isPending ? setArchived.variables.id : null}
                    onEdit={setEditing}
                    onSetArchived={(animal, isArchived) =>
                        setArchived.mutate({ id: animal.id, isArchived })
                    }
                />
            )}

            <Pagination page={paged.page} totalPages={paged.totalPages} onChange={setPage} />

            <Modal
                open={editing !== null}
                title={editing === 'new' ? 'Add animal' : 'Edit animal'}
                onClose={close}
            >
                {editing !== null && (
                    <AnimalForm animal={editing === 'new' ? null : editing} onDone={close} />
                )}
            </Modal>
        </>
    );
}
