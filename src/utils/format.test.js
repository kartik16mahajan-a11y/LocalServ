import { formatPrice, formatDate, getInitials, todayISO } from './format';

describe('format utilities', () => {
  it('formats INR prices cleanly', () => {
    expect(formatPrice(249)).toBe('₹249');
    expect(formatPrice(1999)).toBe('₹1,999');
  });

  it('formats ISO dates for display', () => {
    expect(formatDate('2026-11-02')).toContain('2026');
    expect(formatDate('')).toBe('');
  });

  it('extracts up to 2 uppercase initials', () => {
    expect(getInitials('Kartik Mahajan')).toBe('KM');
    expect(getInitials('Vikram')).toBe('V');
    expect(getInitials('A B C')).toBe('AB');
  });

  it('returns today in YYYY-MM-DD format', () => {
    expect(todayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
