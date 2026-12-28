import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, ValidationError } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MAT_NATIVE_DATE_FORMATS, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { NewExpense } from '../../../shared/models/expense';
import { startOfDay } from '../../../shared/utils/dates';
import { eurosToCents } from '../../../shared/utils/money';
import { ExpenseFormModel, expenseRules, parseAmount } from '../expense-rules';

/** Asks for a new expense. Closes with the expense, or with nothing when cancelled. */
@Component({
  imports: [
    FormField,
    FormRoot,
    MatButton,
    MatDatepickerModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInput,
  ],
  providers: [
    // Shows dates the same way as the expense table, for example "Dec 28, 2026".
    provideNativeDateAdapter({
      ...MAT_NATIVE_DATE_FORMATS,
      display: {
        ...MAT_NATIVE_DATE_FORMATS.display,
        dateInput: { year: 'numeric', month: 'short', day: 'numeric' },
      },
    }),
  ],
  selector: 'app-expense-form-dialog',
  styleUrl: './expense-form-dialog.scss',
  templateUrl: './expense-form-dialog.html',
})
export class ExpenseFormDialog {
  private readonly dialogRef = inject<MatDialogRef<ExpenseFormDialog, NewExpense>>(MatDialogRef);

  private readonly model = signal<ExpenseFormModel>({
    description: '',
    amount: '',
    date: startOfDay(new Date()),
  });

  protected readonly expenseForm = form(this.model, expenseRules, {
    submission: {
      action: async () => this.save(),
      onInvalid: (field) => field().errorSummary()[0]?.fieldTree().focusBoundControl(),
    },
  });

  /** Skips errors without a message, such as those the date picker adds. */
  protected errorMessage(errors: readonly ValidationError[]): string {
    return errors.find(({ message }) => message)?.message ?? 'Enter a valid value';
  }

  private save(): void {
    const { description, amount: amountText, date } = this.model();
    const amount = parseAmount(amountText);
    if (amount !== null && date !== null) {
      this.dialogRef.close({
        description: description.trim(),
        amountCents: eurosToCents(amount),
        date: startOfDay(date),
      });
    }
  }
}
