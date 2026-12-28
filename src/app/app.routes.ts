import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'expenses',
    loadComponent: () =>
      import('./features/expenses/expenses-page/expenses-page').then((m) => m.ExpensesPage),
  },
  {
    path: 'monthly',
    loadComponent: () =>
      import('./features/monthly/monthly-page/monthly-page').then((m) => m.MonthlyPage),
  },
  { path: '**', redirectTo: 'expenses' },
];
