import { type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface PageTransitionProps {
  children: ReactNode
  className?: string
}

export function PageTransition({ children, className }: PageTransitionProps) {
  const shouldReduce = useReducedMotion()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={shouldReduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={shouldReduce ? undefined : { opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
