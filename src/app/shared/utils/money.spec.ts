import { centsToEuros, eurosToCents } from './money';

describe('money', () => {
  it('converts euros to whole cents', () => {
    expect(eurosToCents(19.99)).toBe(1999);
    expect(eurosToCents(0.29)).toBe(29);
    expect(eurosToCents(1.1)).toBe(110);
  });

  it('converts cents to euros', () => {
    expect(centsToEuros(1999)).toBe(19.99);
  });
});
