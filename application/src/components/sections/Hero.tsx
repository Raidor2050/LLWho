import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Button } from '@/components/ui/Button'
import { LogoMark } from '@/components/icons/LogoMark'
import { ChevronDown } from 'lucide-react'

interface HeroProps {
  onNavigate: (section: string) => void
}

export function Hero({ onNavigate }: HeroProps) {
  const shouldReduce = useReducedMotion()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(224,254,255,0.04)_0%,_transparent_60%)]" />

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <LogoMark />
        </motion.div>

        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-sm font-body text-text-tertiary tracking-widest uppercase mb-4"
        >
          Who powers your AI?
        </motion.p>

        <motion.p
          initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-base text-text-secondary font-body max-w-md mx-auto mb-8 leading-relaxed text-center"
        >
          An interactive educational laboratory for understanding how modern AI development stacks work.
        </motion.p>

        <motion.div
          initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button size="lg" onClick={() => onNavigate('harnesses')}>
            Start Exploring
          </Button>
          <Button variant="secondary" size="lg" onClick={() => onNavigate('learn')}>
            Learn the Stack
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={shouldReduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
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
