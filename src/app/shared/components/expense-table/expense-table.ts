import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, effect, input, viewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Expense } from '../../models/expense';
import { centsToEuros } from '../../utils/money';

/** A sortable and paged table of expenses, the newest first by default. */
@Component({
  imports: [CurrencyPipe, DatePipe, MatPaginator, MatSort, MatSortHeader, MatTableModule],
  selector: 'app-expense-table',
  styleUrl: './expense-table.scss',
  templateUrl: './expense-table.html',
})
export class ExpenseTable {
  readonly expenses = input.required<readonly Expense[]>();
  /** The name of the table for screen readers. */
  readonly label = input.required<string>();

  protected readonly columns = ['date', 'description', 'amount'];
  protected readonly dataSource = new MatTableDataSource<Expense>();
  protected readonly centsToEuros = centsToEuros;

  private readonly paginator = viewChild.required(MatPaginator);
  private readonly sort = viewChild.required(MatSort);

  constructor() {
    this.dataSource.sortingDataAccessor = sortValue;

    effect(() => {
      this.dataSource.sort = this.sort();
      this.dataSource.paginator = this.paginator();
    });

    effect(() => {
      this.dataSource.data = [...this.expenses()];
      this.showFirstPage();
    });
  }

  protected showFirstPage(): void {
    this.paginator().firstPage();
  }
}

function sortValue(expense: Expense, column: string): string | number {
  switch (column) {
    case 'description':
      return expense.description.toLowerCase();
    case 'amount':
      return expense.amountCents;
    default:
      return expense.date.getTime();
  }
}
