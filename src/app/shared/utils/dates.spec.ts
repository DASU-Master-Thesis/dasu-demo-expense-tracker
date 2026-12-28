import { addMonths, daysInMonth, isSameMonth, startOfDay, startOfMonth } from './dates';

describe('dates', () => {
  it('removes the time from a date', () => {
    expect(startOfDay(new Date(2026, 4, 17, 23, 59))).toEqual(new Date(2026, 4, 17));
  });

  it('finds the first day of a month', () => {
    expect(startOfMonth(new Date(2026, 4, 31, 12))).toEqual(new Date(2026, 4, 1));
  });

  it('moves between months across a year boundary and from a long month to a short one', () => {
    expect(addMonths(new Date(2026, 0, 15), -1)).toEqual(new Date(2025, 11, 1));
    expect(addMonths(new Date(2026, 0, 31), 1)).toEqual(new Date(2026, 1, 1));
  });

  it('counts the days in a month, including leap years', () => {
    expect(daysInMonth(new Date(2026, 1, 1))).toBe(28);
    expect(daysInMonth(new Date(2028, 1, 1))).toBe(29);
  });

  it('does not treat the same month of different years as equal', () => {
    expect(isSameMonth(new Date(2026, 4, 1), new Date(2026, 4, 31))).toBe(true);
    expect(isSameMonth(new Date(2026, 4, 1), new Date(2025, 4, 1))).toBe(false);
  });
});
