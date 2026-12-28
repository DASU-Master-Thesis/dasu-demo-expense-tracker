import { centsToEuros, eurosToCents, hasAtMostTwoDecimals } from './money';

describe('money', () => {
  it('converts euros to whole cents', () => {
    expect(eurosToCents(19.99)).toBe(1999);
    expect(eurosToCents(0.29)).toBe(29);
    expect(eurosToCents(1.1)).toBe(110);
  });

  it('converts cents to euros', () => {
    expect(centsToEuros(1999)).toBe(19.99);
  });

  it('accepts at most two decimals', () => {
    for (const amount of [5, 5.1, 5.12, 0.01, 4.35, 1234567.89]) {
      expect(hasAtMostTwoDecimals(amount)).toBe(true);
    }
    for (const amount of [5.123, 0.001, 1.005]) {
      expect(hasAtMostTwoDecimals(amount)).toBe(false);
    }
  });
});
