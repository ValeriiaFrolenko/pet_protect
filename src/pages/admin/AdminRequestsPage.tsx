import { useMemo, useState } from 'react';
import { ErrorState } from '../../components/ErrorState';
import { LoadingState } from '../../components/LoadingState';
import { Pagination } from '../../components/Pagination';
import { SelectField } from '../../components/SelectField';
import { filterRequests, type RequestFilter } from '../../features/admin/adminFilters';
import { REQUEST_FILTER_OPTIONS } from '../../features/admin/adminOptions';
import { describeDecisionError } from '../../features/admin/errorMessages';
import { RequestsTable } from '../../features/admin/RequestsTable';
import { useAdminRequests, useDecideRequest } from '../../hooks/useAdminRequests';
import { paginate } from '../../lib/paginate';

/** Адмінка: заявки на усиновлення з фільтром за статусом і рішеннями «схвалити / відхилити». */
export function AdminRequestsPage() {
    const { data, isPending, isError, error, refetch } = useAdminRequests();
    const decide = useDecideRequest();
    const [status, setStatus] = useState<RequestFilter>('pending');
    const [page, setPage] = useState(1);

    const visible = useMemo(() => filterRequests(data ?? [], status), [data, status]);
    const paged = paginate(visible, page);

    if (isPending) {
        return <LoadingState />;
    }

    if (isError && !data) {
        return <ErrorState message={error.message} onRetry={() => void refetch()} />;
    }

    return (
        <>
            <div className="admin__toolbar">
                <SelectField
                    label="Status"
                    value={status}
                    options={REQUEST_FILTER_OPTIONS}
                    onChange={(value) => {
                        setStatus(value);
                        setPage(1);
                    }}
                />
            </div>

            {decide.isError && (
                <p className="field__error" role="alert">
                    {describeDecisionError(decide.error)}
                </p>
            )}

            {paged.total === 0 ? (
                <p className="state state--empty">No requests found.</p>
            ) : (
                <RequestsTable
                    requests={paged.items}
                    decidingId={decide.isPending ? decide.variables.requestId : null}
                    onDecide={decide.mutate}
                />
            )}

            <Pagination page={paged.page} totalPages={paged.totalPages} onChange={setPage} />
        </>
    );
}
