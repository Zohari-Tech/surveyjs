import { describe, it, expect } from 'vitest';
import { formatDate, parseDate } from './dateUtils';

describe('Date Utility Functions', () => {
    it('should format date correctly', () => {
        const date = new Date('2023-10-01');
        expect(formatDate(date)).toBe('October 1, 2023');
    });

    it('should parse date correctly', () => {
        const dateString = 'October 1, 2023';
        expect(parseDate(dateString)).toEqual(new Date('2023-10-01'));
    });
});