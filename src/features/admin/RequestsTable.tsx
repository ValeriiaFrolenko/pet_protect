import { Link } from 'react-router-dom';
import { ConfirmButton } from '../../components/ConfirmButton';
import { formatAdoptionStatus, formatDateTime } from '../../lib/format';
import type { AdminAdoptionRequest, DecideRequestInput } from '../../types/admin';

interface RequestsTableProps {
    requests: readonly AdminAdoptionRequest[];
    /** `id` заявки, рішення щодо якої зараз надсилається. */
    decidingId: number | null;
    onDecide: (input: DecideRequestInput) => void;
}

/**
 * Таблиця заявок на усиновлення. Для заявок у статусі `pending` показує кнопки «Approve» і
 * «Reject». Відхилення потребує підтвердження, оскільки тварина знову стає доступною.
 */
export function RequestsTable({ requests, decidingId, onDecide }: RequestsTableProps) {
    return (
        <div className="admin__table-wrap">
            <table className="admin-table" role="table">
                <thead role="rowgroup">
                    <tr role="row">
                        <th scope="col" role="columnheader">Date</th>
                        <th scope="col" role="columnheader">Animal</th>
                        <th scope="col" role="columnheader">Requester</th>
                        <th scope="col" role="columnheader">Message</th>
                        <th scope="col" role="columnheader">Status</th>
                        <th scope="col" role="columnheader">Actions</th>
                    </tr>
                </thead>
                <tbody role="rowgroup">
                    {requests.map((request) => (
                        <tr role="row" key={request.id}>
                            <td role="cell" data-label="Date">
                                <time dateTime={request.created_at}>
                                    {formatDateTime(request.created_at)}
                                </time>
                            </td>
                            <td role="cell" data-label="Animal">
                                <Link to={`/animals/${request.animal_id}`}>
                                    {request.animal?.name ?? `#${request.animal_id}`}
                                </Link>
                            </td>
                            <td role="cell" data-label="Requester" className="admin-table__email">{request.requester_email || 'Unknown'}</td>
                            <td role="cell" data-label="Message" className="admin-table__message">{request.message}</td>
                            <td role="cell" data-label="Status">{formatAdoptionStatus(request.status)}</td>
                            <td role="cell" data-label="Actions">
                                {request.status === 'pending' && (
                                    <div className="admin-table__actions">
                                        <button
                                            type="button"
                                            className="button button--primary"
                                            disabled={decidingId === request.id}
                                            onClick={() =>
                                                onDecide({
                                                    requestId: request.id,
                                                    decision: 'approved',
                                                })
                                            }
                                        >
                                            Approve
                                        </button>
                                        <ConfirmButton
                                            label="Reject"
                                            pendingLabel="Rejecting..."
                                            isPending={decidingId === request.id}
                                            title="Reject this request?"
                                            description="The animal becomes available again."
                                            confirmLabel="Reject"
                                            dismissLabel="Keep pending"
                                            onConfirm={() =>
                                                onDecide({
                                                    requestId: request.id,
                                                    decision: 'rejected',
                                                })
                                            }
                                        />
                                    </div>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
