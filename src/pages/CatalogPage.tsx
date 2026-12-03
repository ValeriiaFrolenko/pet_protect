import { useMemo, useRef } from 'react';
import { ErrorState } from '../components/ErrorState';
import { Pagination } from '../components/Pagination';
import { CatalogFilters } from '../features/catalog/CatalogFilters';
import { CatalogGrid } from '../features/catalog/CatalogGrid';
import { CatalogSkeleton } from '../features/catalog/CatalogSkeleton';
import { FILTER_DEFAULTS } from '../features/catalog/catalogOptions';
import { filterAndSortAnimals, hasActiveFilters } from '../features/catalog/catalogQuery';
import { useCatalogParams } from '../features/catalog/useCatalogParams';
import { useAnimals } from '../hooks/useAnimals';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { paginate } from '../lib/paginate';

/**
 * Каталог тварин: пошук, фільтри, сортування та клієнтська пагінація по 10 записів. Параметри
 * зберігаються в URL.
 */
export function CatalogPage() {
    useDocumentTitle('Animals');

    const { data, isPending, isError, error, refetch } = useAnimals();
    const { params, updateParams } = useCatalogParams();
    const resultsRef = useRef<HTMLDivElement>(null);

    const { search, species, status, sort, page } = params;

    // Фільтрація із сортуванням відокремлені від пагінації: під час зміни сторінки лише
    // вибирається інший фрагмент готового списку.
    const filtered = useMemo(
        () => (data ? filterAndSortAnimals(data, { search, species, status, sort }) : null),
        [data, search, species, status, sort],
    );
    const catalog = useMemo(() => (filtered ? paginate(filtered, page) : null), [filtered, page]);

    const handlePageChange = (nextPage: number) => {
        updateParams({ page: nextPage });
        resultsRef.current?.scrollIntoView({ block: 'start' });
    };

    const resetFilters = () => updateParams(FILTER_DEFAULTS);

    if (isError && !data) {
        return <ErrorState message={error.message} onRetry={() => void refetch()} />;
    }

    return (
        <section className="catalog">
            <h1>Our animals</h1>

            <CatalogFilters params={params} onChange={updateParams} />

            {isPending || !catalog ? (
                <CatalogSkeleton />
            ) : (
                <div ref={resultsRef}>
                    <h2 className="visually-hidden">Results</h2>
                    <div className="catalog__summary">
                        <p role="status">Found: {catalog.total}</p>
                        {hasActiveFilters(params) && (
                            <button type="button" className="button button--quiet" onClick={resetFilters}>
                                Reset filters
                            </button>
                        )}
                    </div>

                    {catalog.items.length === 0 ? (
                        <p className="state state--empty">
                            No animals match your filters. Try another name or reset the filters.
                        </p>
                    ) : (
                        <CatalogGrid animals={catalog.items} />
                    )}

                    <Pagination
                        page={catalog.page}
                        totalPages={catalog.totalPages}
                        onChange={handlePageChange}
                    />
                </div>
            )}
        </section>
    );
}
