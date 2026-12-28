import { maxDate, required, schema, validate } from '@angular/forms/signals';
import { startOfDay } from '../../shared/utils/dates';

export interface ExpenseFormModel {
  description: string;
  /** The text as typed. A number would lose what is being typed, such as the point in "12.". */
  amount: string;
  date: Date | null;
}

const DESCRIPTION_REQUIRED = 'Enter a description';

export const expenseRules = schema<ExpenseFormModel>((path) => {
  required(path.description, { message: DESCRIPTION_REQUIRED });
  validate(path.description, ({ value }) =>
    value() !== '' && value().trim() === ''
      ? { kind: 'blank', message: DESCRIPTION_REQUIRED }
      : undefined,
  );

  required(path.amount, { message: 'Enter an amount' });
  validate(path.amount, ({ value }) => {
    if (value() === '') {
      return undefined;
    }
    const amount = parseAmount(value());
    if (amount === null) {
      return { kind: 'notANumber', message: 'Enter an amount such as 12.50' };
    }
    if (amount <= 0) {
      return { kind: 'notPositive', message: 'The amount must be greater than zero' };
    }
    if (/[.,]\d{3,}/.test(value())) {
      return { kind: 'tooManyDecimals', message: 'Use at most two decimals' };
    }
    return undefined;
  });

  required(path.date, { message: 'Enter a valid date' });
  maxDate(path.date, () => endOfToday(), { message: 'The date cannot be in the future' });
});

/** Reads an amount in euro with a decimal point or comma. Returns null if it is not a number. */
export function parseAmount(text: string): number | null {
  const amount = text.trim().replace(',', '.');
  return /^-?(\d+\.?\d*|\.\d+)$/.test(amount) ? Number(amount) : null;
}

function endOfToday(): Date {
  const end = startOfDay(new Date());
  end.setHours(23, 59, 59, 999);
  return end;
}
