# Design References — LLWho?

## Dependencies (Installed)

### 1. Remotion (remotion-dev/remotion)
- **URL**: https://github.com/remotion-dev/remotion
- **Stars**: 56K+
- **License**: Custom (free for personal/small, paid for commercial)
- **Decision**: STUDY ONLY — Not installed
- **Why**: Remotion is a video rendering framework (renders React to video frames server-side), NOT a web animation library. Using it for interactive web animations would be architecturally wrong.
- **Techniques to study**: Compositional animation patterns, scene structure, timeline concepts
- **Where it influences LLWho?**: Animation timing concepts and compositional thinking

### 2. Taste Skill (Leonxlnx/taste-skill)
- **URL**: https://github.com/Leonxlnx/taste-skill
- **Stars**: 78K+
- **License**: MIT
- **Decision**: STUDY ONLY — Principles extracted, not installed
- **Why**: The most popular anti-slop frontend framework for AI agents
- **Key principles borrowed**:
  - DESIGN_VARIANCE, MOTION_INTENSITY, VISUAL_DENSITY dials
  - Anti-slop rules (no generic patterns)
  - Spring motion over cubic-bezier
  - Layout variance enforcement
- **Where it influences LLWho?**: Core design philosophy, motion principles, anti-pattern avoidance

### 3. Design.md (google-labs-code/design.md)
- **URL**: https://github.com/google-labs-code/design.md
- **Stars**: 27K+
- **License**: Apache 2.0
- **Decision**: STUDY ONLY — Format reference
- **Why**: Google's format for describing visual identity to coding agents
- **Key concepts**: YAML front matter tokens + markdown prose, machine-readable design tokens
- **Where it influences LLWho?**: Data architecture thinking, design token structure

### 4. Visual Taste Lab (siuserxiaowei/visual-taste-lab)
- **URL**: https://github.com/siuserxiaowei/visual-taste-lab
- **Stars**: 30
- **License**: MIT
- **Decision**: STUDY ONLY
- **Why**: Open-source design-language workflow for coding agents
- **Key concepts**: VI audit, page type classification, design language distillation
- **Where it influences LLWho?**: Design system methodology

### 5. Senlindesign Taste Skill (senlindesign/taste-skill)
- **URL**: https://github.com/senlindesign/taste-skill
- **Stars**: 291
- **License**: MIT
- **Decision**: STUDY ONLY
- **Why**: Design DNA extractor — reverse-engineers website design taste
- **Key concepts**: 4-step pipeline, design tokens + trade-offs
- **Where it influences LLWho?**: Token extraction methodology

## Inspiring Design Principles

### Visual Identity
- AMOLED black foundation (#000000)
- Luminous surfaces (near-black grays for depth)
- Single accent color: #E0FEFF (cool luminous cyan)
- No purple AI gradients, no glassmorphism
- Premium, technical, minimal

### Typography
- Space Grotesk (display/headlines) — technical, geometric
- Inter (body) — supremely readable UI font
- JetBrains Mono (code/data) — developer signaling

### Motion
- Spring physics > cubic-bezier
- Animate to communicate state, never for decoration
- Respect prefers-reduced-motion
- Duration: instant(0ms) → fast(100ms) → normal(200ms) → moderate(300ms) → slow(500ms) → cinematic(800ms)

### Anti-Patterns to Avoid
- Purple/blue AI gradients
- Generic SaaS dashboard grids
- Glassmorphism / backdrop-blur
- Giant hero text (> 6rem)
- Cluttered 4+ column grids
- Linear/ease CSS transitions
- Spinners for loading (use skeletons)
- Pure white #FFFFFF (use soft #F5F5F5)
- Box shadows for depth (use luminosity contrast)
