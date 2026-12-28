import { addMonths, isSameMonth } from '../utils/dates';
import { createMockExpenses } from './mock-expenses';

describe('createMockExpenses', () => {
  const days = [
    new Date(2026, 2, 1),
    new Date(2026, 2, 31),
    new Date(2026, 0, 15),
    new Date(2028, 1, 29),
  ];

  for (const today of days) {
    it(`covers three months without future dates on ${today.toDateString()}`, () => {
      const expenses = createMockExpenses(today);

      expect(expenses).toHaveLength(40);
      expect(new Set(expenses.map(({ id }) => id)).size).toBe(40);
      expect(expenses.every(({ date }) => date <= today)).toBe(true);
      const countIn = (month: Date) =>
        expenses.filter(({ date }) => isSameMonth(date, month)).length;
      expect([0, -1, -2].map((offset) => countIn(addMonths(today, offset)))).toEqual([14, 13, 13]);
    });
  }
});
