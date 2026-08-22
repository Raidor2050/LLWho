# AGENTS.md — LLWho? Project

## Quick Start
```bash
cd application
npm install
npm run dev
```

## Build Commands
- `npm run dev` — Development server
- `npm run build` — Production build (tsc + vite build)
- `npm run preview` — Preview production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript type checking

## Architecture
- **Stack**: Vite + React 19 + TypeScript + Tailwind CSS v4
- **Animation**: Motion (Framer Motion successor) + GSAP ScrollTrigger
- **Routing**: TanStack Router (file-based)
- **Components**: Radix UI primitives + custom design system
- **State**: Zustand (minimal, selector-based)
- **Icons**: Lucide React

## Design System
- AMOLED black foundation (#000000)
- Surface layers: #0A0A0A → #111111 → #1A1A1A → #222222
- Accent: #E0FEFF (cool luminous cyan)
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (code)
- Motion: Spring physics preferred, respect prefers-reduced-motion

## File Conventions
- Components: PascalCase (e.g., `HarnessCard.tsx`)
- Hooks: camelCase with `use` prefix (e.g., `useReducedMotion.ts`)
- Data files: camelCase (e.g., `harnesses.ts`)
- Types: PascalCase (e.g., `Harness.ts`)
- Styles: Tailwind utility classes, globals.css for base tokens

## Data Architecture
Research data lives in `src/data/` separate from UI:
- `harnesses.ts` — AI harness/tool data
- `providers.ts` — Model provider data with pricing
- `runtimes.ts` — Local runtime data
- `models.ts` — Open-weight model families
- `concepts.ts` — Educational concept definitions

Each entry includes `sources` with official URLs for verification.

## Critical Rules
1. Never fabricate pricing, URLs, or compatibility claims
2. Always verify external links before including
3. Respect `prefers-reduced-motion`
4. TypeScript strict mode — no `any` types
5. No comments unless explicitly asked
6. Test on mobile, desktop, and reduced-motion
7. Keep data separate from UI components
