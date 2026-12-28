import { Expense } from '../../shared/models/expense';
import { addMonths, startOfMonth } from '../../shared/utils/dates';

/**
 * The months a user can choose, the newest first: the last twelve months, and further back if
 * there are older expenses.
 */
export function monthOptions(expenses: readonly Expense[], today: Date): Date[] {
  const oldest = expenses.reduce(
    (month, { date }) => (date < month ? startOfMonth(date) : month),
    addMonths(today, -11),
  );
  const months: Date[] = [];
  for (let month = startOfMonth(today); month >= oldest; month = addMonths(month, -1)) {
    months.push(month);
  }
  return months;
}
