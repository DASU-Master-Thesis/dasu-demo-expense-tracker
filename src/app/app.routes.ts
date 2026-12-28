import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'expenses',
    loadComponent: () =>
      import('./features/expenses/expenses-page/expenses-page').then((m) => m.ExpensesPage),
  },
  { path: '**', redirectTo: 'expenses' },
];
