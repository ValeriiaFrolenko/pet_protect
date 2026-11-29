import { describe, expect, it } from 'vitest';
import { toAppError } from '../../lib/errors';
import { describeAdminError } from './errorMessages';

describe('describeAdminError', () => {
    it('explains why an animal with a pending request cannot be changed', () => {
        const error = toAppError({ message: 'pending request', code: 'PP001' });

        expect(describeAdminError(error)).toContain('pending adoption request');
    });
});
