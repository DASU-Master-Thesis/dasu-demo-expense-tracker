import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ExpenseTable } from '../../../shared/components/expense-table/expense-table';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { NewExpense } from '../../../shared/models/expense';
import { ExpenseStore } from '../../../shared/services/expense-store';
import { ExpenseFormDialog } from '../expense-form-dialog/expense-form-dialog';

@Component({
  imports: [ExpenseTable, MatButton, MatIcon, PageHeader],
  selector: 'app-expenses-page',
  styleUrl: './expenses-page.scss',
  templateUrl: './expenses-page.html',
})
export class ExpensesPage {
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly store = inject(ExpenseStore);

  protected readonly expenses = this.store.expenses;

  protected openForm(): void {
    this.dialog
      .open<ExpenseFormDialog, void, NewExpense>(ExpenseFormDialog, { width: '480px' })
      .afterClosed()
      .subscribe((expense) => {
        if (expense) {
          this.store.add(expense);
          this.snackBar.open('Expense added', undefined, { duration: 4000 });
        }
      });
  }
}
