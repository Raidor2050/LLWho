# Implementation Plan — LLWho?

## Architecture

| Layer | Technology | Version |
|-------|-----------|---------|
| Build | Vite | 6.x |
| Framework | React | 19.x |
| Language | TypeScript | ~5.6 |
| Styling | Tailwind CSS | 4.x |
| Animation (UI) | Motion | 13.x |
| Animation (Scroll) | GSAP + ScrollTrigger | 3.15.x |
| Routing | TanStack Router | 1.x |
| Accessible UI | Radix UI | latest |
| Icons | Lucide React | 1.x |
| State | Zustand | 5.x |

## Project Structure

```
application/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/              # Button, Card, Badge, Input, etc.
│   │   ├── layout/          # Header, Footer, Layout
│   │   ├── sections/        # Hero, HarnessExplorer, etc.
│   │   ├── animations/      # FadeIn, StaggerList, ScrollReveal
│   │   └── icons/           # Custom SVG icons
│   ├── hooks/
│   ├── lib/
│   │   ├── cn.ts
│   │   └── animations.ts
│   ├── routes/
│   ├── stores/
│   ├── styles/
│   │   └── globals.css
│   ├── data/
│   │   ├── harnesses.ts
│   │   ├── providers.ts
│   │   ├── models.ts
│   │   ├── runtimes.ts
│   │   └── concepts.ts
│   ├── types/
│   ├── main.tsx
│   └── App.tsx
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Build Phases

### Phase 1: Foundation
- Project scaffolding (Vite + React + TS + Tailwind)
- Design system tokens (colors, typography, spacing)
- Global styles
- Core UI components (Button, Card, Badge, Input)
- Layout (Header, Footer, page structure)
- Router setup

### Phase 2: Data Layer
- Research data files (harnesses, providers, runtimes, models)
- Type definitions
- Data hooks

### Phase 3: Core Sections
- Opening/Hero experience
- "What is a Harness?" educational section
- Harness Explorer with filtering
- Provider Explorer with pricing
- Local Runtime Explorer
- Stack Builder with animations
- Agent/Swarm/Runtimes education

### Phase 4: Motion & Polish
- Scroll animations (GSAP ScrollTrigger)
- Page transitions (Motion AnimatePresence)
- Card hover/selection animations
- Stack builder plug-in animation
- Loading states (skeletons)
- Reduced motion support

### Phase 5: Validation
- TypeScript strict mode passes
- Lint passes
- Production build succeeds
- All external links verified
- Mobile responsive
- Keyboard accessible
- Reduced motion works
