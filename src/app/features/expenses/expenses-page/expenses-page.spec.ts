import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MATERIAL_ANIMATIONS } from '@angular/material/core';
import { MatDialogHarness } from '@angular/material/dialog/testing';
import { MatFormFieldHarness } from '@angular/material/form-field/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatSnackBarHarness } from '@angular/material/snack-bar/testing';
import { ExpenseStore } from '../../../shared/services/expense-store';
import { ExpensesPage } from './expenses-page';

describe('ExpensesPage', () => {
  let loader: HarnessLoader;
  let store: ExpenseStore;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [{ provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } }],
    });
    const fixture = TestBed.createComponent(ExpensesPage);
    loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    store = TestBed.inject(ExpenseStore);
    await clickButton(/Add expense/);
  });

  async function clickButton(text: string | RegExp): Promise<void> {
    await (await loader.getHarness(MatButtonHarness.with({ text }))).click();
  }

  async function field(floatingLabelText: string): Promise<MatFormFieldHarness> {
    return loader.getHarness(MatFormFieldHarness.with({ floatingLabelText }));
  }

  async function enter(label: string, value: string): Promise<void> {
    const input = await (await field(label)).getControl(MatInputHarness);
    await input?.setValue(value);
  }

  it('adds a valid expense, dated today by default, and confirms it', async () => {
    await enter('Description', '  Tea  ');
    await enter('Amount', '3.45');
    await clickButton('Add');

    const now = new Date();
    expect(store.expenses()).toHaveLength(41);
    expect(store.expenses()[0]).toMatchObject({
      description: 'Tea',
      amountCents: 345,
      date: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
    });
    expect(await loader.getAllHarnesses(MatDialogHarness)).toHaveLength(0);
    const snackBar = await loader.getHarness(MatSnackBarHarness);
    expect(await snackBar.getMessage()).toBe('Expense added');
  });

  it('shows messages and adds nothing when the form is invalid', async () => {
    await enter('Description', '   ');
    await enter('Amount', '0');
    await enter('Date', 'Jan 1, 2999');
    await clickButton('Add');

    expect(await (await field('Description')).getTextErrors()).toEqual(['Enter a description']);
    expect(await (await field('Amount')).getTextErrors()).toEqual([
      'The amount must be greater than zero',
    ]);
    expect(await (await field('Date')).getTextErrors()).toEqual([
      'The date cannot be in the future',
    ]);
    expect(await loader.getAllHarnesses(MatDialogHarness)).toHaveLength(1);
    expect(store.expenses()).toHaveLength(40);
  });

  it('adds nothing when the form is cancelled', async () => {
    await enter('Description', 'Tea');
    await clickButton('Cancel');

    expect(await loader.getAllHarnesses(MatDialogHarness)).toHaveLength(0);
    expect(store.expenses()).toHaveLength(40);
  });
});
