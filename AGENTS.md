# Expense Tracker

## Tech Stack
- React 19 + Vite 7
- No test framework configured
- ESLint with flat config

## Commands
```bash
npm install
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build to dist/
npm run lint     # ESLint (ignores dist/)
npm run preview  # Preview production build
```

## Architecture

### Component Hierarchy
```
src/
├── App.jsx                      # Root component, manages transactions state
├── main.jsx                     # Entry point
├── data/
│   └── categories.js            # Shared categories constant
└── components/
    ├── Summary.jsx             # Displays income, expenses, balance
    ├── TransactionForm.jsx     # Form for adding transactions (manages form state)
    └── TransactionList.jsx     # Transaction table with filters (manages filter state)
```

### State Management
- `App.jsx` owns `transactions` state (single source of truth)
- `TransactionForm` owns form input state (description, amount, type, category)
- `TransactionList` owns filter state (filterType, filterCategory)
- `Summary` is purely presentational, receives transactions as prop

### Data Flow
- `App` → `Summary`: transactions prop
- `App` → `TransactionForm`: onAdd callback to add new transactions
- `App` → `TransactionList`: transactions prop (filtering handled internally)

## Notes
- Amounts are stored/calculated as strings, not numbers (known bug in course starter)
- No API, persistence, or backend — all state is in React useState
- The README notes this is intentionally buggy course material
