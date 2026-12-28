# Expense Tracker

A small app for personal expenses. You record by hand what you spent money on and see how much you spent in a month.

It is a demo app for DASU, a platform that measures how applications use a given design system. It is not meant for real-world use: it has no backend, starts with example data and forgets new expenses when the page is refreshed.

## What it does

- **Expenses:** a sortable, paged table of all expenses, and a form to add a new one.
- **Monthly:** the total spent in a month and the expenses behind it.

It is built with Angular and Angular Material.

## Run it

You need [Node.js](https://nodejs.org/) and npm.

```bash
npm install
npm start
```

Then open <http://localhost:4200/>.

## Build and test

```bash
npm run build
npm test
```

## Structure

- `src/app/features/`: one directory per feature. Features do not import from each other.
- `src/app/shared/`: components, state, types, data and functions used by more than one feature.
