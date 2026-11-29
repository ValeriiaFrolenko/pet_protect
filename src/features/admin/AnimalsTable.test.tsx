// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { stubDialog } from '../../test/stubDialog';
import type { AdminAnimal } from '../../types/animal';
import { AnimalsTable } from './AnimalsTable';

const animal: AdminAnimal = {
    id: 7,
    name: 'Rex',
    species: 'dog',
    breed: null,
    age_months: null,
    sex: null,
    description: '',
    photo_url: '/rex.jpg',
    status: 'available',
    created_at: '',
    archived_at: null,
};

function renderTable(item: AdminAnimal) {
    const onSetArchived = vi.fn();

    render(
        <MemoryRouter>
            <AnimalsTable
                animals={[item]}
                pendingId={null}
                onEdit={vi.fn()}
                onSetArchived={onSetArchived}
            />
        </MemoryRouter>,
    );

    return onSetArchived;
}

describe('AnimalsTable', () => {
    beforeAll(stubDialog);
    afterEach(cleanup);

    it('archives only after confirmation', () => {
        const onSetArchived = renderTable(animal);

        fireEvent.click(screen.getByRole('button', { name: 'Archive' }));
        expect(onSetArchived).not.toHaveBeenCalled();

        const dialog = screen.getByRole('dialog');
        fireEvent.click(within(dialog).getByRole('button', { name: 'Archive' }));
        expect(onSetArchived).toHaveBeenCalledWith(animal, true);
    });

    it('offers only restoring for an archived animal', () => {
        const archived = { ...animal, archived_at: '2026-11-29T00:00:00Z' };
        const onSetArchived = renderTable(archived);

        expect(screen.queryByRole('button', { name: 'Edit' })).toBeNull();
        expect(screen.queryByRole('link')).toBeNull();

        fireEvent.click(screen.getByRole('button', { name: 'Restore' }));
        expect(onSetArchived).toHaveBeenCalledWith(archived, false);
    });
});
