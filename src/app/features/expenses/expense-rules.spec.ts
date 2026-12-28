import { Injector, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import { ExpenseFormModel, expenseRules, parseAmount } from './expense-rules';

describe('expenseRules', () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  function messages(changes: Partial<ExpenseFormModel>): (string | undefined)[] {
    const model = signal<ExpenseFormModel>({
      description: 'Lunch',
      amount: '12.50',
      date: today,
      ...changes,
    });
    const expenseForm = form(model, expenseRules, { injector: TestBed.inject(Injector) });
    return expenseForm()
      .errorSummary()
      .map(({ message }) => message);
  }

  it('accepts a complete expense', () => {
    expect(messages({})).toEqual([]);
  });

  it('requires every field', () => {
    expect(messages({ description: '', amount: '', date: null })).toEqual([
      'Enter a description',
      'Enter an amount',
      'Enter a valid date',
    ]);
  });

  it('rejects a description of only spaces', () => {
    expect(messages({ description: '   ' })).toEqual(['Enter a description']);
  });

  it('rejects amounts that are not greater than zero', () => {
    expect(messages({ amount: '0' })).toEqual(['The amount must be greater than zero']);
    expect(messages({ amount: '-5' })).toEqual(['The amount must be greater than zero']);
    expect(messages({ amount: '0.01' })).toEqual([]);
  });

  it('rejects amounts with more than two decimals', () => {
    expect(messages({ amount: '1.234' })).toEqual(['Use at most two decimals']);
    expect(messages({ amount: '1,234' })).toEqual(['Use at most two decimals']);
  });

  it('rejects amounts that are not a number', () => {
    for (const amount of ['abc', '1e3', '1.2.3', '1,234.50', '.']) {
      expect(messages({ amount })).toEqual(['Enter an amount such as 12.50']);
    }
  });

  it('rejects dates in the future', () => {
    expect(messages({ date: tomorrow })).toEqual(['The date cannot be in the future']);
    expect(messages({ date: new Date(2020, 0, 1) })).toEqual([]);
  });
});

describe('parseAmount', () => {
  it('reads a decimal point or a decimal comma', () => {
    expect(parseAmount('12.50')).toBe(12.5);
    expect(parseAmount(' 12,50 ')).toBe(12.5);
    expect(parseAmount('12')).toBe(12);
  });

  it('returns null for text that is not a number', () => {
    expect(parseAmount('twelve')).toBeNull();
  });
});
