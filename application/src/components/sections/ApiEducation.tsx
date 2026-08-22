import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Key, Shield, AlertTriangle, ArrowRight } from 'lucide-react'

const flowSteps = [
  {
    label: 'Your App',
    description: 'The code you write',
  },
  {
    label: 'API Key',
    description: 'Your secret credential',
  },
  {
    label: 'Provider',
    description: 'Anthropic, OpenAI, Google...',
  },
  {
    label: 'Model',
    description: 'Claude, GPT, Gemini...',
  },
  {
    label: 'Response',
    description: 'AI-generated output',
  },
]

const keyFacts = [
  {
    icon: Key,
    title: 'Unique identifier',
    description: 'Tied to your account, used to authenticate every request.',
    color: 'text-accent',
    bg: 'bg-accent/5',
  },
  {
    icon: Shield,
    title: 'Billed per usage',
    description: 'You pay for tokens consumed — input and output — not a flat fee.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/5',
  },
  {
    icon: Key,
    title: 'Keep them secret',
    description: 'Anyone with your key can use your account and burn your credits.',
    color: 'text-amber-400',
    bg: 'bg-amber-400/5',
  },
  {
    icon: Shield,
    title: 'Store in env vars',
    description: 'Use .env files and environment variables — never hardcode in source.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/5',
  },
]

export function ApiEducation() {
  const shouldReduce = useReducedMotion()

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              Authentication
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              What is an API Key?
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              An API key is a secret token that identifies you to an AI provider.
              Every request your app makes includes this key to authenticate and bill usage.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-16">
            <h3 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-6 text-center">
              Request Flow
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              {flowSteps.map((step, i) => (
                <div key={step.label} className="flex items-center gap-3 md:gap-4">
                  <motion.div
                    initial={shouldReduce ? { opacity: 0.8 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: shouldReduce ? 0.01 : 0.4,
                      delay: i * 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-center"
                  >
                    <div className="px-4 py-3 rounded-card border border-border-subtle bg-surface-3">
                      <p className="font-display font-semibold text-sm text-text-primary">
                        {step.label}
                      </p>
                      <p className="text-xs text-text-tertiary font-body mt-0.5">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                  {i < flowSteps.length - 1 && (
                    <motion.div
                      initial={shouldReduce ? { opacity: 0.8 } : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: shouldReduce ? 0.01 : 0.3,
                        delay: i * 0.12 + 0.15,
                      }}
                    >
                      <ArrowRight size={16} className="text-text-muted hidden md:block" />
                      <ArrowRight size={16} className="text-text-muted md:hidden rotate-90" />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="p-5 rounded-card border border-red-500/30 bg-red-500/5 mb-12">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-card bg-red-500/10 text-red-400 shrink-0">
                <AlertTriangle size={18} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm text-red-400 mb-1 flex items-center gap-2">
                  Security Warning
                  <Badge variant="error">Critical</Badge>
                </h3>
                <p className="text-sm text-text-secondary font-body leading-relaxed">
                  Never publish API keys in GitHub repositories or frontend source code.
                  Exposed keys lead to unauthorized usage, stolen credits, and potential abuse of your account.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h3 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-6 text-center">
            Key Facts
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {keyFacts.map((fact, i) => (
              <motion.div
                key={fact.title}
                initial={shouldReduce ? { opacity: 0.8 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduce ? 0.01 : 0.45,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Card className="h-full">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-card bg-surface-2 ${fact.color}`}>
                      <fact.icon size={16} />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sm text-text-primary mb-1">
                        {fact.title}
                      </h4>
                      <p className="text-xs text-text-secondary font-body leading-relaxed">
                        {fact.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
