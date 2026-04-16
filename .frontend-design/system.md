# Design System - Expense Tracker

## Direction
**Data & Analysis** - Clean, precise financial interface optimized for data visualization and quick comprehension.

Rationale: Finance apps need trust and clarity. This direction provides mathematical precision with clear hierarchy, perfect for displaying spending patterns and financial summaries.

## Typography
- **Display:** Space Grotesk (bold, modern, geometric)
- **Body:** IBM Plex Sans (clean, technical, highly readable)
- **Mono:** IBM Plex Mono (for numbers and amounts)

### Scale
```
--text-xs: 11px
--text-sm: 13px
--text-base: 15px
--text-lg: 18px
--text-xl: 24px
--text-2xl: 32px
--text-3xl: 40px
```

## Color Tokens
```css
:root {
  /* Backgrounds - Dark theme */
  --color-bg: #0d0f12;
  --color-surface: #161a1f;
  --color-surface-raised: #1e232b;
  --color-surface-hover: #252a33;

  /* Text */
  --color-text: #f0f2f5;
  --color-text-secondary: #8b929e;
  --color-text-muted: #5c6370;

  /* Accent - Electric teal (trust + modern) */
  --color-accent: #00d4aa;
  --color-accent-hover: #00f0c0;
  --color-accent-muted: rgba(0, 212, 170, 0.12);

  /* Semantic - Finance colors */
  --color-income: #22c55e;
  --color-income-muted: rgba(34, 197, 94, 0.15);
  --color-expense: #f43f5e;
  --color-expense-muted: rgba(244, 63, 94, 0.15);
  --color-warning: #f59e0b;
  --color-info: #3b82f6;

  /* Chart colors (vibrant but cohesive) */
  --chart-1: #00d4aa;
  --chart-2: #8b5cf6;
  --chart-3: #f59e0b;
  --chart-4: #ec4899;
  --chart-5: #3b82f6;
  --chart-6: #84cc16;
  --chart-7: #f97316;

  /* Borders */
  --color-border: #2a303b;
  --color-border-subtle: #1e232b;
}
```

## Spacing Scale (4px base)
```
--space-0: 0
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-5: 20px
--space-6: 24px
--space-8: 32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
```

## Component Patterns

### Cards
```css
.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: var(--space-5);
  transition: all 0.2s ease;
}

.card:hover {
  border-color: var(--color-border);
  background: var(--color-surface-raised);
}
```

### Summary Cards
```css
.summary-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: var(--space-5);
  position: relative;
  overflow: hidden;
}

.summary-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--accent-color);
}

.summary-card.income::before { background: var(--color-income); }
.summary-card.expense::before { background: var(--color-expense); }
.summary-card.balance::before { background: var(--color-accent); }
```

### Inputs
```css
.input {
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: var(--space-3) var(--space-4);
  color: var(--color-text);
  font-family: var(--font-body);
  transition: all 0.15s ease;
}

.input:focus {
  border-color: var(--color-accent);
  outline: none;
  box-shadow: 0 0 0 3px var(--color-accent-muted);
}

.input::placeholder {
  color: var(--color-text-muted);
}
```

### Buttons
```css
.btn {
  padding: var(--space-3) var(--space-5);
  border-radius: 8px;
  font-weight: 600;
  font-size: var(--text-sm);
  transition: all 0.15s ease;
  cursor: pointer;
}

.btn-primary {
  background: var(--color-accent);
  color: #0d0f12;
  border: none;
}

.btn-primary:hover {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
}

.btn-secondary {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.btn-secondary:hover {
  background: var(--color-surface-hover);
  border-color: var(--color-text-muted);
}

.btn-danger {
  background: var(--color-expense);
  color: white;
  border: none;
}
```

### Table
```css
.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.table th {
  text-align: left;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  border-bottom: 1px solid var(--color-border);
}

.table td {
  padding: var(--space-4);
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: var(--text-sm);
}

.table tr:hover td {
  background: var(--color-surface-hover);
}
```

### Chart Container
```css
.chart-container {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: var(--space-5);
}

.chart-container h3 {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-4);
}
```

## Animation Principles
- **Entrance:** Fade + slide up, 300ms ease-out, 50ms stagger
- **Hover:** Scale 1.02, 200ms ease-out
- **Transitions:** 150-200ms for interactions, 300ms for reveals
- **Easing:** cubic-bezier(0.16, 1, 0.3, 1) for smooth deceleration

## Key Design Elements
1. **Top accent bar** on summary cards for instant type recognition
2. **Monospace numbers** for financial amounts (alignment + precision)
3. **Subtle grid background** pattern for data-focused feel
4. **Vibrant chart colors** against muted UI for focus on data
