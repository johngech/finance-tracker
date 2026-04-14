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
- Single component app: `src/App.jsx` contains all state and logic
- Entry point: `src/main.jsx` → `src/App.jsx`
- Styles: `src/App.css` and `src/index.css`

## Notes
- Amounts are stored/calculated as strings, not numbers (known bug in course starter)
- No API, persistence, or backend — all state is in React useState
- The README notes this is intentionally buggy course material
