import { monthOptions } from './month-options';

describe('monthOptions', () => {
  const today = new Date(2026, 2, 31);

  it('offers the last twelve months, the newest first', () => {
    const months = monthOptions([], today);

    expect(months).toHaveLength(12);
    expect(months[0]).toEqual(new Date(2026, 2, 1));
    expect(months[11]).toEqual(new Date(2025, 3, 1));
  });

  it('goes back to the month of the oldest expense', () => {
    const date = new Date(2024, 1, 29);
    const months = monthOptions([{ id: 1, description: 'Old', amountCents: 100, date }], today);

    expect(months.at(-1)).toEqual(new Date(2024, 1, 1));
  });
});
