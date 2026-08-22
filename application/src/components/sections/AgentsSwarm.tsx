import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { StaggerList, StaggerItem } from '@/components/animations/StaggerList'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Brain, Users, ArrowDown, Layers } from 'lucide-react'

const concepts = [
  {
    icon: Brain,
    label: 'Agent',
    description: 'A system that uses a model plus tools and context to pursue goals.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/5',
    visual: ['MODEL', 'HARNESS', 'AGENT', 'TOOLS'],
  },
  {
    icon: Layers,
    label: 'Runtime',
    description: 'The environment executing the agent.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/5',
    visual: ['RUNTIME', '  └─ AGENT'],
  },
  {
    icon: Users,
    label: 'Swarm',
    description: 'Multiple agents collaborating and delegating.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/5',
    visual: ['AGENT 1', 'AGENT 2', 'AGENT 3', '  ↕ ↕ ↕', 'SWARM'],
  },
]

const fullStack = [
  { label: 'MODEL', color: 'text-blue-400' },
  { label: 'HARNESS', color: 'text-accent' },
  { label: 'AGENT', color: 'text-emerald-400' },
  { label: 'TOOLS', color: 'text-amber-400' },
  { label: 'RUNTIME', color: 'text-purple-400' },
  { label: 'MULTIPLE AGENTS', color: 'text-pink-400' },
  { label: 'SWARM', color: 'text-cyan-400' },
]

function FlowDiagram({ steps, color }: { steps: string[]; color: string }) {
  const shouldReduce = useReducedMotion()

  return (
    <div className="flex flex-col items-center gap-1 mt-4">
      {steps.map((step, i) => (
        <div key={`${step}-${i}`} className="flex flex-col items-center">
          <motion.div
            initial={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: shouldReduce ? 0 : i * 0.12, duration: 0.3 }}
          >
            <Badge variant="default" className={`font-mono text-[10px] tracking-wider ${color} bg-surface-2 border border-border-subtle`}>
              {step}
            </Badge>
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: shouldReduce ? 0 : i * 0.12 + 0.06, duration: 0.2 }}
            >
              <ArrowDown size={12} className="text-text-muted my-0.5" />
            </motion.div>
          )}
        </div>
      ))}
    </div>
  )
}

export function AgentsSwarm() {
  const shouldReduce = useReducedMotion()

  return (
    <section className="py-24 px-4" id="agents">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              Building Intelligence
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              Agents, Runtimes &amp; Swarms
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              From a single model to a collaborating workforce — here's how AI systems compose together.
            </p>
          </div>
        </ScrollReveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerDelay={0.1}>
          {concepts.map((concept) => (
            <StaggerItem key={concept.label}>
              <Card variant="default" className={`h-full ${concept.bg} border-border-subtle`}>
                <div className={`p-2 rounded-card bg-surface-2 ${concept.color} w-fit mb-3`}>
                  <concept.icon size={18} />
                </div>
                <h3 className={`font-display font-semibold text-base ${concept.color} mb-1`}>
                  {concept.label}
                </h3>
                <p className="text-sm text-text-secondary font-body leading-relaxed mb-3">
                  {concept.description}
                </p>
                <FlowDiagram steps={concept.visual} color={concept.color} />
              </Card>
            </StaggerItem>
          ))}
        </StaggerList>

        <ScrollReveal>
          <div className="mt-16">
            <div className="text-center mb-8">
              <Badge variant="accent" className="font-mono text-xs tracking-wider mb-3">
                Full Stack
              </Badge>
              <h3 className="font-display font-semibold text-lg text-text-primary">
                The Complete Picture
              </h3>
              <p className="text-sm text-text-secondary font-body mt-1">
                Every layer builds on the one above it.
              </p>
            </div>

            <Card variant="raised" className="max-w-md mx-auto border-border-default">
              <div className="flex flex-col items-center gap-0">
                {fullStack.map((layer, i) => (
                  <div key={layer.label} className="flex flex-col items-center w-full">
                    <motion.div
                      initial={shouldReduce ? undefined : { opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: shouldReduce ? 0 : i * 0.1,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="w-full"
                    >
                      <div className="flex items-center justify-center gap-3 py-2.5 px-4 rounded-card bg-surface-2 border border-border-subtle">
                        <span className={`font-mono text-xs tracking-widest font-medium ${layer.color}`}>
                          {layer.label}
                        </span>
                      </div>
                    </motion.div>
                    {i < fullStack.length - 1 && (
                      <motion.div
                        initial={shouldReduce ? undefined : { opacity: 0, scaleY: 0 }}
                        whileInView={{ opacity: 1, scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: shouldReduce ? 0 : i * 0.1 + 0.05,
                          duration: 0.25,
                        }}
                        className="h-3 flex items-center justify-center origin-top"
                      >
                        <ArrowDown size={12} className="text-text-muted" />
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
