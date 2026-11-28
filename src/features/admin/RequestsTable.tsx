import { Link } from 'react-router-dom';
import { ConfirmButton } from '../../components/ConfirmButton';
import { formatAdoptionStatus, formatDateTime } from '../../lib/format';
import type { AdminAdoptionRequest, DecideRequestInput } from '../../types/admin';

interface RequestsTableProps {
    requests: readonly AdminAdoptionRequest[];
    /** `id` заявки, рішення по якій зараз надсилається. */
    decidingId: number | null;
    onDecide: (input: DecideRequestInput) => void;
}

/**
 * Таблиця заявок на усиновлення в адмінці. Для заявок у статусі `pending` показує
 * кнопки «Approve» і «Reject». Відхилення просить підтвердження, бо після нього
 * тварина знову стає доступною для інших.
 */
export function RequestsTable({ requests, decidingId, onDecide }: RequestsTableProps) {
    return (
        <div className="admin__table-wrap">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Animal</th>
                        <th scope="col">Requester</th>
                        <th scope="col">Message</th>
                        <th scope="col">Status</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {requests.map((request) => (
                        <tr key={request.id}>
                            <td>
                                <time dateTime={request.created_at}>
                                    {formatDateTime(request.created_at)}
                                </time>
                            </td>
                            <td>
                                <Link to={`/animals/${request.animal_id}`}>
                                    {request.animal?.name ?? `#${request.animal_id}`}
                                </Link>
                            </td>
                            <td>{request.requester_email || 'Unknown'}</td>
                            <td className="admin-table__message">{request.message}</td>
                            <td>{formatAdoptionStatus(request.status)}</td>
                            <td>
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
