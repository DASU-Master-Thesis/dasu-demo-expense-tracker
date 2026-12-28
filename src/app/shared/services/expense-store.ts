import { Service, signal } from '@angular/core';
import { createMockExpenses } from '../data/mock-expenses';
import { Expense, NewExpense } from '../models/expense';
import { isSameMonth } from '../utils/dates';

/** Keeps all expenses in memory. They are reset when the page is refreshed. */
@Service()
export class ExpenseStore {
  private readonly allExpenses = signal<readonly Expense[]>(createMockExpenses(new Date()));

  /** All expenses, the most recently added first. */
  readonly expenses = this.allExpenses.asReadonly();

  add(expense: NewExpense): void {
    this.allExpenses.update((expenses) => [{ ...expense, id: expenses.length + 1 }, ...expenses]);
  }

  expensesInMonth(month: Date): Expense[] {
    return this.expenses().filter(({ date }) => isSameMonth(date, month));
  }

  totalCentsInMonth(month: Date): number {
    return this.expensesInMonth(month).reduce((total, { amountCents }) => total + amountCents, 0);
  }
}
