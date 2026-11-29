// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { stubDialog } from '../../test/stubDialog';
import type { Animal } from '../../types/animal';
import { SponsorshipForm } from './SponsorshipForm';

const mutate = vi.fn();

vi.mock('../../hooks/useSponsorship', () => ({
    useCreateSponsorship: () => ({ mutate, reset: vi.fn(), isPending: false, isError: false }),
}));

const animal: Animal = {
    id: 7,
    name: 'Rex',
    species: 'dog',
    breed: null,
    age_months: null,
    sex: null,
    description: '',
    photo_url: '',
    status: 'available',
    created_at: '',
};

function openForm() {
    render(<SponsorshipForm animal={animal} />);
    fireEvent.click(screen.getByRole('button', { name: 'Sponsor' }));

    return {
        input: screen.getByLabelText('Monthly amount (UAH)'),
        submit: screen.getByRole<HTMLButtonElement>('button', { name: 'Become a sponsor' }),
    };
}

describe('SponsorshipForm', () => {
    beforeAll(stubDialog);
    beforeEach(() => mutate.mockReset());
    afterEach(cleanup);

    it.each(['', '0', '10001'])('disables submit for the amount "%s"', (amount) => {
        const { input, submit } = openForm();

        fireEvent.change(input, { target: { value: amount } });

        expect(submit.disabled).toBe(true);
    });

    it('sends the chosen amount', () => {
        const { input, submit } = openForm();

        fireEvent.change(input, { target: { value: '300' } });
        fireEvent.click(submit);

        expect(mutate).toHaveBeenCalledWith(
            { animalId: 7, monthlyAmount: 300 },
            expect.anything(),
        );
    });
});
