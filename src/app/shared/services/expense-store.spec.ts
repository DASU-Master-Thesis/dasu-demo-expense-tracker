import { computed } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ExpenseStore } from './expense-store';

describe('ExpenseStore', () => {
  // The example expenses are recent, so this month has only what a test adds.
  const february = new Date(2024, 1, 1);
  let store: ExpenseStore;

  beforeEach(() => {
    store = TestBed.inject(ExpenseStore);
  });

  function add(amountCents: number, date: Date): void {
    store.add({ description: 'Test', amountCents, date });
  }

  it('starts with example expenses', () => {
    expect(store.expenses()).toHaveLength(40);
  });

  it('adds an expense with its own id', () => {
    add(1250, new Date(2024, 1, 10));

    expect(store.expenses()).toHaveLength(41);
    expect(store.expenses()[0]).toMatchObject({ description: 'Test', amountCents: 1250 });
    expect(new Set(store.expenses().map(({ id }) => id)).size).toBe(41);
  });

  it('has a total of zero for a month with no expenses', () => {
    expect(store.expensesInMonth(february)).toEqual([]);
    expect(store.totalCentsInMonth(february)).toBe(0);
  });

  it('counts the first and last day of a month, but not the days around them', () => {
    add(1, new Date(2024, 0, 31));
    add(10, new Date(2024, 1, 1));
    add(100, new Date(2024, 1, 29));
    add(1000, new Date(2024, 2, 1));

    expect(store.totalCentsInMonth(february)).toBe(110);
    expect(store.expensesInMonth(february)).toHaveLength(2);
  });

  it('does not count the same month of another year', () => {
    add(500, new Date(2023, 1, 10));

    expect(store.totalCentsInMonth(february)).toBe(0);
  });

  it('adds amounts without rounding errors', () => {
    add(10, new Date(2024, 1, 5));
    add(20, new Date(2024, 1, 6));

    expect(store.totalCentsInMonth(february)).toBe(30);
  });

  it('updates values computed from the total', () => {
    const total = computed(() => store.totalCentsInMonth(february));
    expect(total()).toBe(0);

    add(1999, new Date(2024, 1, 5));

    expect(total()).toBe(1999);
  });
});
