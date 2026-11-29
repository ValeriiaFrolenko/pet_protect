import { Link } from 'react-router-dom';
import { useMyAdoptionRequests } from '../../hooks/useAdoption';
import type { Animal } from '../../types/animal';
import { AdoptionRequestForm } from './AdoptionRequestForm';
import { PendingAdoptionRequest } from './PendingAdoptionRequest';

/**
 * Блок усиновлення на сторінці тварини. Залежно від стану показує власну заявку користувача,
 * повідомлення про активну заявку на іншу тварину (дозволена лише одна), повідомлення про
 * недоступність або форму нової заявки.
 */
export function AdoptionAction({ animal }: { animal: Animal }) {
    const { data: requests, isPending, isError, error } = useMyAdoptionRequests();

    if (isPending) {
        return <span className="action__note">Loading...</span>;
    }

    if (isError) {
        return <span className="form__error">{error.message}</span>;
    }

    const pendingRequest = requests.find((request) => request.status === 'pending');

    if (pendingRequest?.animal_id === animal.id) {
        return <PendingAdoptionRequest request={pendingRequest} />;
    }

    if (pendingRequest) {
        return (
            <span className="action__note">
                You already have a pending request for{' '}
                <Link to={`/animals/${pendingRequest.animal_id}`}>another animal</Link>. Cancel it
                to send a new one.
            </span>
        );
    }

    if (animal.status !== 'available') {
        return <span className="action__note">Not available for adoption</span>;
    }

    return <AdoptionRequestForm animal={animal} />;
}
