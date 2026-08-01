# UX.md — Design System & Accessibility Principles

## Design Doctrine & Interaction Standards

Monolith Dynamics interfaces are built to feel human, premium, intentional, and responsive across industrial tablets, control room consoles, and desktop monitors.

---

## 1. Design System Tokens & Aesthetics

- **Color Palette**: Dark mode primary background (`#07090e`), Glassmorphic card surface (`#0f1420`), Accent Cyan (`#06b6d4`), Accent Blue (`#2563eb`), Accent Emerald (`#10b981`).
- **Typography**: Inter (UI text), JetBrains Mono (numerical data, code, telemetry values).
- **Visual Depth**: Subtle glassmorphism (`backdrop-filter: blur(16px)`), micro-animations (`cubic-bezier(0.175, 0.885, 0.32, 1.275)`), dynamic hover elevation.

---

## 2. Accessibility (WCAG 2.1 AA Compliance)

- **Contrast Ratios**: Minimum 4.5:1 text-to-background contrast across all dark themes.
- **Keyboard Navigation**: Full tab index traversal support across pitch decks, calculation forms, and interactive slide controls.
- **Screen Reader ARIA**: Form inputs and dynamic output values contain explicit `aria-label` and `role` attributes.
- **Responsive Layout**: Mobile-first fluid grids scaling seamlessly from 320px screens up to 4K industrial multi-monitor control displays.
