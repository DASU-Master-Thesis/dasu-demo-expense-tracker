import { Expense } from '../models/expense';
import { addMonths, daysInMonth } from '../utils/dates';

/** Day of the month, description and amount in cents. */
type MockEntry = readonly [day: number, description: string, amountCents: number];

const CURRENT_MONTH: readonly MockEntry[] = [
  [1, 'Rent', 75000],
  [2, 'Groceries', 6418],
  [4, 'Coffee with Anna', 780],
  [6, 'Monthly bus pass', 3500],
  [8, 'Electricity bill', 5832],
  [10, 'Pharmacy', 1345],
  [12, 'Groceries', 4890],
  [14, 'Cinema tickets', 2200],
  [17, 'Lunch', 1250],
  [19, 'Phone bill', 1999],
  [22, 'Groceries', 7125],
  [25, 'Birthday present', 3995],
  [28, 'Dinner at the Italian restaurant', 4670],
  [31, 'Haircut', 2500],
];

const PREVIOUS_MONTH: readonly MockEntry[] = [
  [1, 'Rent', 75000],
  [3, 'Groceries', 5876],
  [5, 'Monthly bus pass', 3500],
  [7, 'Running shoes', 8995],
  [9, 'Electricity bill', 6104],
  [11, 'Coffee beans', 1290],
  [14, 'Groceries', 6733],
  [16, 'Dentist', 6000],
  [18, 'Phone bill', 1999],
  [21, 'Train tickets', 3480],
  [24, 'Groceries', 5217],
  [27, 'Books', 2745],
  [31, 'Pizza', 1890],
];

const TWO_MONTHS_AGO: readonly MockEntry[] = [
  [1, 'Rent', 75000],
  [2, 'Monthly bus pass', 3500],
  [4, 'Groceries', 7012],
  [6, 'Concert tickets', 5600],
  [9, 'Electricity bill', 4987],
  [12, 'Groceries', 4365],
  [13, 'Bike repair', 3850],
  [16, 'Lunch', 1120],
  [18, 'Phone bill', 1999],
  [20, 'Winter jacket', 11990],
  [23, 'Groceries', 6248],
  [26, 'Museum', 1400],
  [31, 'Vet visit', 4500],
];

/** About 40 example expenses in the month of `today` and the two months before it. */
export function createMockExpenses(today: Date): Expense[] {
  const datedEntries = [
    ...datePastMonth(TWO_MONTHS_AGO, addMonths(today, -2)),
    ...datePastMonth(PREVIOUS_MONTH, addMonths(today, -1)),
    ...dateCurrentMonth(CURRENT_MONTH, today),
  ];
  return datedEntries.map((entry, index) => ({ id: index + 1, ...entry })).reverse();
}

function datePastMonth(entries: readonly MockEntry[], month: Date): Omit<Expense, 'id'>[] {
  const lastDay = daysInMonth(month);
  return entries.map(([day, description, amountCents]) => ({
    description,
    amountCents,
    date: new Date(month.getFullYear(), month.getMonth(), Math.min(day, lastDay)),
  }));
}

/** Squeezes the days of a full month into the days up to today, so none is in the future. */
function dateCurrentMonth(entries: readonly MockEntry[], today: Date): Omit<Expense, 'id'>[] {
  return entries.map(([day, description, amountCents]) => ({
    description,
    amountCents,
    date: new Date(today.getFullYear(), today.getMonth(), Math.ceil((day / 31) * today.getDate())),
  }));
}
