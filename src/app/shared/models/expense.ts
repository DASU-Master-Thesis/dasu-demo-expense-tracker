export interface Expense {
  readonly id: number;
  readonly description: string;
  /** Whole cents, so that adding amounts never causes rounding errors. */
  readonly amountCents: number;
  /** The day of the expense, at local midnight. */
  readonly date: Date;
}

export type NewExpense = Omit<Expense, 'id'>;
