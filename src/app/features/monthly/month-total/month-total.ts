import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { centsToEuros } from '../../../shared/utils/money';

@Component({
  imports: [CurrencyPipe, DatePipe, MatCardModule],
  selector: 'app-month-total',
  styleUrl: './month-total.scss',
  templateUrl: './month-total.html',
})
export class MonthTotal {
  readonly month = input.required<Date>();
  readonly totalCents = input.required<number>();

  protected readonly total = computed(() => centsToEuros(this.totalCents()));
}
