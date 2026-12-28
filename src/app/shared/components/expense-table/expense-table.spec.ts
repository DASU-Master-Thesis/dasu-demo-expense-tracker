import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatPaginatorHarness } from '@angular/material/paginator/testing';
import { MatSortHarness } from '@angular/material/sort/testing';
import { MatTableHarness } from '@angular/material/table/testing';
import { Expense } from '../../models/expense';
import { ExpenseTable } from './expense-table';

describe('ExpenseTable', () => {
  const expenses: Expense[] = Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    description: `Expense ${index + 1}`,
    amountCents: (12 - index) * 100000 + 50,
    date: new Date(2026, 4, index + 1),
  }));
  let fixture: ComponentFixture<ExpenseTable>;
  let loader: HarnessLoader;

  beforeEach(() => {
    fixture = TestBed.createComponent(ExpenseTable);
    fixture.componentRef.setInput('expenses', expenses);
    fixture.componentRef.setInput('label', 'Expenses');
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  async function rows(): Promise<string[][]> {
    return (await loader.getHarness(MatTableHarness)).getCellTextByIndex();
  }

  it('shows the newest expenses first, ten on a page', async () => {
    expect(await rows()).toHaveLength(10);
    expect((await rows())[0]).toEqual(['May 12, 2026', 'Expense 12', '€1,000.50']);

    await (await loader.getHarness(MatPaginatorHarness)).goToNextPage();

    expect((await rows()).map(([, description]) => description)).toEqual([
      'Expense 2',
      'Expense 1',
    ]);
  });

  it('sorts by amount as a number', async () => {
    const sort = await loader.getHarness(MatSortHarness);
    await (await sort.getSortHeaders({ label: 'Amount' }))[0].click();

    expect((await rows())[0][2]).toBe('€12,000.50');
    expect((await rows())[3][2]).toBe('€9,000.50');
  });

  it('returns to the first page when the sorting changes', async () => {
    await (await loader.getHarness(MatPaginatorHarness)).goToNextPage();
    const sort = await loader.getHarness(MatSortHarness);
    await (await sort.getSortHeaders({ label: 'Date' }))[0].click();

    expect((await rows())[0][1]).toBe('Expense 1');
  });

  it('returns to the first page when the expenses change', async () => {
    await (await loader.getHarness(MatPaginatorHarness)).goToNextPage();
    fixture.componentRef.setInput('expenses', expenses.slice(0, 11));

    expect((await rows())[0][1]).toBe('Expense 11');
  });
});
