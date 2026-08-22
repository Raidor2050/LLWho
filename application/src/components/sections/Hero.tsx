import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Button } from '@/components/ui/Button'
import { ChevronDown } from 'lucide-react'

interface HeroProps {
  onNavigate: (section: string) => void
}

const stackLayers = [
  { label: 'Human', color: 'text-text-primary' },
  { label: 'Harness', color: 'text-accent' },
  { label: 'Model', color: 'text-blue-400' },
  { label: 'Tools', color: 'text-amber-400' },
  { label: 'Agent', color: 'text-emerald-400' },
  { label: 'Runtime', color: 'text-purple-400' },
  { label: 'Swarm', color: 'text-rose-400' },
]

export function Hero({ onNavigate }: HeroProps) {
  const shouldReduce = useReducedMotion()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(224,254,255,0.03)_0%,_transparent_70%)]" />

      <motion.div
        initial={shouldReduce ? undefined : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center relative z-10"
      >
        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-sm font-body text-text-tertiary tracking-widest uppercase mb-6"
        >
          Who powers your AI?
        </motion.p>

        <h1 className="font-display font-bold text-display-2xl leading-[1.1] tracking-tight mb-6">
          <span className="text-text-primary">LL</span>
          <span className="text-accent">Who</span>
          <span className="text-text-primary">?</span>
        </h1>

        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-lg text-text-secondary font-body max-w-xl mx-auto mb-10 leading-relaxed"
        >
          An interactive educational laboratory for understanding how modern AI development stacks work.
          Discover the layers between you and the model.
        </motion.p>

        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button size="lg" onClick={() => onNavigate('harnesses')}>
            Start Exploring
          </Button>
          <Button variant="secondary" size="lg" onClick={() => onNavigate('learn')}>
            Learn the Stack
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={shouldReduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-16 relative z-10"
      >
        <div className="flex flex-col items-center gap-1">
          {stackLayers.map((layer, i) => (
            <motion.div
              key={layer.label}
              initial={shouldReduce ? undefined : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.1, duration: 0.4 }}
              className="flex items-center gap-3"
            >
              <div className="w-1 h-1 rounded-full bg-border-strong" />
              <span className={`text-xs font-mono ${layer.color} tracking-wide`}>
                {layer.label}
              </span>
              {i < stackLayers.length - 1 && (
                <div className="w-px h-4 bg-border-subtle ml-1" />
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={shouldReduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8"
      >
        <motion.div
          animate={shouldReduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  )
}
