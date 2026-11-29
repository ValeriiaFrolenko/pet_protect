import { ConfirmButton } from '../../components/ConfirmButton';
import { useCancelSponsorship } from '../../hooks/useSponsorship';
import { formatMoney } from '../../lib/format';
import type { Animal } from '../../types/animal';
import type { Sponsorship } from '../../types/sponsorship';
import { describeSponsorshipError } from './errorMessages';

/** Активне спонсорство користувача з кнопкою скасування, що потребує підтвердження. */
export function ActiveSponsorship({
    animal,
    sponsorship,
}: {
    animal: Animal;
    sponsorship: Sponsorship;
}) {
    const cancelSponsorship = useCancelSponsorship();

    return (
        <div className="action">
            <span className="action__note">
                Sponsoring: {formatMoney(sponsorship.monthly_amount)} / month
            </span>
            <ConfirmButton
                label="Cancel sponsorship"
                pendingLabel="Cancelling..."
                isPending={cancelSponsorship.isPending}
                title={`Stop sponsoring ${animal.name}?`}
                description="The monthly sponsorship will end. You can start a new one later."
                confirmLabel="Stop sponsoring"
                dismissLabel="Keep sponsorship"
                onConfirm={() => cancelSponsorship.mutate(sponsorship.id)}
            />
            {cancelSponsorship.isError && (
                <span className="form__error">
                    {describeSponsorshipError(cancelSponsorship.error)}
                </span>
            )}
        </div>
    );
}
