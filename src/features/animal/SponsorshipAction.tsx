import { useMySponsorships } from '../../hooks/useSponsorship';
import type { Animal } from '../../types/animal';
import { ActiveSponsorship } from './ActiveSponsorship';
import { SponsorshipForm } from './SponsorshipForm';

/**
 * Блок спонсорства на сторінці тварини: активне спонсорство з можливістю скасування або форма
 * нового внеску. Для прилаштованої тварини без активного спонсорства не відображається.
 */
export function SponsorshipAction({ animal }: { animal: Animal }) {
    const { data: sponsorships, isPending, isError, error } = useMySponsorships();

    if (isPending) {
        return null;
    }

    if (isError) {
        return <span className="form__error">{error.message}</span>;
    }

    const active = sponsorships.find(
        (sponsorship) => sponsorship.animal_id === animal.id && sponsorship.active,
    );

    if (active) {
        return <ActiveSponsorship animal={animal} sponsorship={active} />;
    }

    if (animal.status === 'adopted') {
        return null;
    }

    return <SponsorshipForm animal={animal} />;
}
