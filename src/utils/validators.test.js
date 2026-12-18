import { isEmail, isPhone } from './validators';

describe('validators', () => {
  it('validates standard email addresses', () => {
    expect(isEmail('user@localserv.in')).toBe(true);
    expect(isEmail('  priya.sharma@gmail.com  ')).toBe(true);
    expect(isEmail('invalid-email')).toBe(false);
    expect(isEmail('user@')).toBe(false);
  });

  it('validates 10-digit Indian mobile numbers starting with 6-9', () => {
    expect(isPhone('9876543210')).toBe(true);
    expect(isPhone('6123456789')).toBe(true);
    expect(isPhone('5123456789')).toBe(false);
    expect(isPhone('98765')).toBe(false);
    expect(isPhone('98765432101')).toBe(false);
  });
});
