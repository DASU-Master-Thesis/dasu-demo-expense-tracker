import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ExpenseTable } from '../../../shared/components/expense-table/expense-table';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { ExpenseStore } from '../../../shared/services/expense-store';
import { startOfMonth } from '../../../shared/utils/dates';
import { monthOptions } from '../month-options';
import { MonthPicker } from '../month-picker/month-picker';
import { MonthTotal } from '../month-total/month-total';

@Component({
  imports: [DatePipe, ExpenseTable, MonthPicker, MonthTotal, PageHeader],
  selector: 'app-monthly-page',
  styleUrl: './monthly-page.scss',
  templateUrl: './monthly-page.html',
})
export class MonthlyPage {
  private readonly store = inject(ExpenseStore);

  protected readonly month = signal(startOfMonth(new Date()));
  protected readonly months = computed(() => monthOptions(this.store.expenses(), new Date()));
  protected readonly expenses = computed(() => this.store.expensesInMonth(this.month()));
  protected readonly totalCents = computed(() => this.store.totalCentsInMonth(this.month()));
}
