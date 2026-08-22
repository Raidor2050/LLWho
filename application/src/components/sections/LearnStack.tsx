import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { StaggerList, StaggerItem } from '@/components/animations/StaggerList'
import { ArrowRight, Cpu, Brain, Wrench, FileCode, Zap } from 'lucide-react'

const layers = [
  {
    icon: Brain,
    label: 'Human',
    description: 'You. The one with the idea, the code, the question.',
    color: 'text-text-primary',
    bg: 'bg-surface-3',
  },
  {
    icon: Cpu,
    label: 'Harness',
    description: 'The software environment that organizes how an AI model interacts with your world.',
    color: 'text-accent',
    bg: 'bg-accent/5',
  },
  {
    icon: Zap,
    label: 'Model',
    description: 'The intelligence. The pattern-matching engine that generates, reasons, and creates.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/5',
  },
  {
    icon: Wrench,
    label: 'Tools',
    description: 'File system, terminal, browser, APIs — the capabilities beyond pure text generation.',
    color: 'text-amber-400',
    bg: 'bg-amber-400/5',
  },
  {
    icon: FileCode,
    label: 'Agent',
    description: 'A system that uses a model plus tools and context to pursue goals autonomously.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/5',
  },
]

export function LearnStack() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              The Architecture
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              How AI Stacks Work
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              Modern AI tools are built from layers. Each layer has a specific role.
              Understanding them is the key to choosing the right tools.
            </p>
          </div>
        </ScrollReveal>

        <StaggerList className="space-y-4" staggerDelay={0.08}>
          {layers.map((layer, i) => (
            <StaggerItem key={layer.label}>
              <div className={`flex items-start gap-4 p-5 rounded-card border border-border-subtle ${layer.bg} transition-colors hover:border-border-default`}>
                <div className={`p-2 rounded-card bg-surface-2 ${layer.color}`}>
                  <layer.icon size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-text-muted">Layer {i + 1}</span>
                    <ArrowRight size={10} className="text-text-muted" />
                    <h3 className={`font-display font-semibold text-base ${layer.color}`}>
                      {layer.label}
                    </h3>
                  </div>
                  <p className="text-sm text-text-secondary font-body leading-relaxed">
                    {layer.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>

        <ScrollReveal>
          <div className="mt-12 p-6 rounded-card border border-border-subtle bg-surface-2">
            <h3 className="font-display font-semibold text-base text-text-primary mb-2 flex items-center gap-2">
              <span className="text-accent">→</span>
              What is a Harness?
            </h3>
            <p className="text-sm text-text-secondary font-body leading-relaxed mb-4">
              A <strong className="text-text-primary">harness</strong> is the software environment that organizes how an AI model
              interacts with instructions, tools, files, code, and other capabilities.
              Think of it as the cockpit where you pilot the model.
            </p>
            <p className="text-sm text-text-secondary font-body leading-relaxed">
              Examples: Claude Code, Cursor, Cline, OpenCode, Aider.
              Each one gives you a different interface, different tools, and a different workflow —
              but they all connect to AI models to help you build.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
