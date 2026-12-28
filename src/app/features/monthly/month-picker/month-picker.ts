import { DatePipe } from '@angular/common';
import { Component, computed, input, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { isSameMonth } from '../../../shared/utils/dates';

@Component({
  imports: [DatePipe, MatFormFieldModule, MatIcon, MatIconButton, MatSelectModule],
  selector: 'app-month-picker',
  styleUrl: './month-picker.scss',
  templateUrl: './month-picker.html',
})
export class MonthPicker {
  /** The months to choose from, the newest first. */
  readonly months = input.required<readonly Date[]>();
  readonly month = model.required<Date>();

  protected readonly isSameMonth = isSameMonth;

  private readonly index = computed(() =>
    this.months().findIndex((month) => isSameMonth(month, this.month())),
  );
  protected readonly previous = computed(() => this.months().at(this.index() + 1));
  protected readonly next = computed(() =>
    this.index() > 0 ? this.months()[this.index() - 1] : undefined,
  );

  protected select(month: Date | undefined): void {
    if (month) {
      this.month.set(month);
    }
  }
}
