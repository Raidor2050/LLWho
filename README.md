# LLWho? — Who Powers Your AI?

An interactive educational laboratory for understanding how modern AI development stacks work.

## What is LLWho?

LLWho? teaches you the layers between you and the AI model:

- **Human** → You
- **Harness** → The software environment (Claude Code, Cursor, Cline...)
- **Model** → The intelligence (GPT, Claude, Llama...)
- **Tools** → File system, terminal, browser, APIs
- **Agent** → System that uses model + tools to pursue goals
- **Runtime** → Environment executing the agent (Ollama, LM Studio...)
- **Swarm** → Multiple agents collaborating

## Features

- **Harness Explorer** — Compare 13+ AI coding tools with filtering
- **Provider Explorer** — Compare model providers with real pricing
- **Local Runtime Explorer** — Explore Ollama, LM Studio, llama.cpp and more
- **Stack Builder** — Assemble your AI stack interactively
- **Educational Content** — Learn API keys, agents, swarms, and more
- **Animated Diagrams** — Visual flow diagrams that teach architecture

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Vite 8 | Build tool |
| React 19 | UI framework |
| TypeScript 6 | Type safety |
| Tailwind CSS 4 | Styling |
| Motion | UI animations |
| GSAP | Scroll animations |
| Radix UI | Accessible components |
| Lucide React | Icons |
| Zustand | State management |

## Getting Started

```bash
cd application
npm install
npm run dev
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run linter |

## Architecture

```
application/
├── src/
│   ├── components/
│   │   ├── ui/          # Button, Card, Badge, Input
│   │   ├── layout/      # Header, Footer
│   │   ├── sections/    # Hero, HarnessExplorer, ProviderExplorer...
│   │   ├── animations/  # FadeIn, StaggerList, ScrollReveal
│   │   └── icons/       # Custom SVG icons
│   ├── data/            # Research data (harnesses, providers, runtimes, models)
│   ├── hooks/           # useReducedMotion, useMediaQuery
│   ├── stores/          # Zustand state
│   ├── types/           # TypeScript interfaces
│   └── lib/             # Utilities (cn, animations)
```

## Design System

- **Foundation**: AMOLED black (#000000)
- **Accent**: #E0FEFF (cool luminous cyan)
- **Typography**: Space Grotesk (display), Inter (body), JetBrains Mono (code)
- **Motion**: Spring physics, respects prefers-reduced-motion

## Data Accuracy

All pricing, URLs, and compatibility claims are sourced from official documentation. See `research/` directory for source data.

## License

MIT
