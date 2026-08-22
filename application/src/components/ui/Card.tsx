import { type ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/cn'

interface CardProps {
  variant?: 'raised' | 'default' | 'sunken'
  hover?: boolean
  selected?: boolean
  className?: string
  children: ReactNode
  onClick?: () => void
}

const surfaces = {
  raised: 'bg-surface-4 border-border-default',
  default: 'bg-surface-3 border-border-subtle',
  sunken: 'bg-surface-1 border-transparent',
}

export function Card({
  variant = 'default',
  hover = false,
  selected = false,
  className,
  children,
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -1, transition: { type: 'spring', stiffness: 400, damping: 17 } } : undefined}
      onClick={onClick}
      className={cn(
        'rounded-card border p-6 transition-colors duration-normal',
        surfaces[variant],
        hover && 'cursor-pointer hover:bg-surface-4 hover:border-border-default',
        selected && 'border-l-2 border-l-accent',
        className
      )}
    >
      {children}
    </motion.div>
  )
}
