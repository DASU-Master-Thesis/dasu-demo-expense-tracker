import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { MatTableHarness } from '@angular/material/table/testing';
import { ExpenseStore } from '../../../shared/services/expense-store';
import { MonthlyPage } from './monthly-page';

describe('MonthlyPage', () => {
  let fixture: ComponentFixture<MonthlyPage>;
  let loader: HarnessLoader;
  let store: ExpenseStore;

  beforeEach(() => {
    store = TestBed.inject(ExpenseStore);
    fixture = TestBed.createComponent(MonthlyPage);
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  function totalText(): string {
    const element = fixture.nativeElement as HTMLElement;
    return element.querySelector('app-month-total')?.textContent ?? '';
  }

  function euros(cents: number): string {
    return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'EUR' });
  }

  it('opens on the current month and updates its total when an expense is added', async () => {
    const today = new Date();
    const before = store.totalCentsInMonth(today);
    await fixture.whenStable();
    expect(totalText()).toContain(euros(before));

    store.add({ description: 'Tea', amountCents: 345, date: today });
    await fixture.whenStable();

    expect(totalText()).toContain(euros(before + 345));
  });

  it('shows the total of the previous month', async () => {
    const today = new Date();
    const previousMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const button = MatButtonHarness.with({ selector: '[aria-label="Previous month"]' });
    await (await loader.getHarness(button)).click();

    expect(totalText()).toContain(euros(store.totalCentsInMonth(previousMonth)));
  });

  it('shows zero and a message for a month with no expenses', async () => {
    const select = await loader.getHarness(MatSelectHarness);
    await select.open();
    const options = await select.getOptions();
    await options[options.length - 1].click();

    expect(totalText()).toContain('€0.00');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('No expenses in');
    expect(await loader.getAllHarnesses(MatTableHarness)).toHaveLength(0);
  });

  it('does not go past the current month', async () => {
    const button = MatButtonHarness.with({ selector: '[aria-label="Next month"]' });

    expect(await (await loader.getHarness(button)).isDisabled()).toBe(true);
  });
});
