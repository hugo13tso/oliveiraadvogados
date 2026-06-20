# AI Development Rules & Tech Stack

This document outlines the tech stack, architectural patterns, and development rules for the **Oliveira Advogados** premium law firm web application.

## Tech Stack

*   **Framework:** React 18 with TypeScript (Vite-powered build system).
*   **Routing:** React Router DOM (`react-router-dom` v6) with routes managed in `src/App.tsx`.
*   **Styling:** Tailwind CSS combined with custom CSS variables in `src/globals.css` for premium animations, custom cursors, and noise overlays.
*   **Icons:** Lucide React (`lucide-react`) for clean, modern vector icons.
*   **Internationalization:** Custom lightweight translation system managed via `src/lib/translations.ts` supporting Portuguese (`pt`), English (`en`), and Spanish (`es`).
*   **Utilities:** `clsx` and `tailwind-merge` for dynamic and safe Tailwind class merging.

---

## Development Rules & Guidelines

### 1. Styling & Theme Consistency
*   **Colors:** Always use the premium dark/gold theme. Use the CSS variables defined in `src/globals.css` (e.g., `var(--gold)`, `var(--bg-primary)`, `var(--text-secondary)`) or Tailwind classes mapped to them.
*   **Animations:** Utilize the custom scroll reveal classes (`reveal`, `reveal-left`, `reveal-right`, `reveal-scale`, `img-reveal`) to maintain the premium, smooth entrance animations.
*   **Responsive Design:** Ensure all components are fully responsive, adapting gracefully from mobile screens up to ultra-wide monitors.

### 2. Internationalization (i18n)
*   **Data Attributes:** Always use the `data-i18n` attribute on elements containing text to support real-time language switching.
*   **Translation Keys:** Add all new text strings to `src/lib/translations.ts` under the appropriate keys for `pt`, `en`, and `es`.
*   **Fallback Text:** Provide a default text inside the tag as a fallback before translations load.

### 3. Component Architecture
*   **Single Responsibility:** Keep components small, focused, and under 100 lines of code where possible.
*   **File Structure:** 
    *   Pages belong in `src/pages/` (e.g., `src/pages/Index.tsx`).
    *   Reusable UI components belong in `src/components/`.
    *   Helper functions and utilities belong in `src/lib/` or `src/utils/`.
*   **Interactive Elements:** Ensure interactive elements (buttons, links, cards) are registered with the custom cursor hover effects by adding appropriate classes or tags.

### 4. Code Quality & Best Practices
*   **TypeScript:** Always use strict typing. Avoid using `any`.
*   **Performance:** Use `lazy` loading for heavy images and optimize scroll/mouse event listeners with proper cleanup in `useEffect` hooks.