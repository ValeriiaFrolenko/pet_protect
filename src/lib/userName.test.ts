import { describe, expect, it } from 'vitest';
import { toShortName } from './userName';

describe('toShortName', () => {
    it('takes the first word of a full name', () => {
        expect(toShortName('  Olena  Kovalenko ')).toBe('Olena');
    });

    it('takes the part of an email before "@"', () => {
        expect(toShortName('olena.k@example.com')).toBe('olena.k');
    });
});
