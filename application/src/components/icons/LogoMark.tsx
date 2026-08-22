import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function LogoMark() {
  const shouldReduce = useReducedMotion()

  return (
    <div className="relative w-48 h-48 sm:w-56 sm:h-56 mx-auto mb-8">
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0FEFF" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#E0FEFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0FEFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#7AFCFE" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#E0FEFF" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="ring-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E0FEFF" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#2A4A4E" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E0FEFF" stopOpacity="0.3" />
          </linearGradient>
          <filter id="text-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx="100" cy="100" r="90" fill="url(#glow)" />

        <motion.circle
          cx="100"
          cy="100"
          r="70"
          stroke="url(#ring-grad)"
          strokeWidth="0.5"
          fill="none"
          initial={shouldReduce ? undefined : { rotate: 0 }}
          animate={shouldReduce ? undefined : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '100px 100px' }}
        />

        <motion.circle
          cx="100"
          cy="100"
          r="80"
          stroke="url(#ring-grad-2)"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="4 8"
          initial={shouldReduce ? undefined : { rotate: 0 }}
          animate={shouldReduce ? undefined : { rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '100px 100px' }}
        />

        <motion.circle
          cx="100"
          cy="100"
          r="55"
          stroke="#E0FEFF"
          strokeWidth="0.5"
          fill="none"
          strokeOpacity="0.15"
          initial={shouldReduce ? undefined : { rotate: 0 }}
          animate={shouldReduce ? undefined : { rotate: 360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '100px 100px' }}
        />

        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          const x = 100 + 70 * Math.cos(rad)
          const y = 100 + 70 * Math.sin(rad)
          return (
            <motion.circle
              key={angle}
              cx={x}
              cy={y}
              r="1.5"
              fill="#E0FEFF"
              initial={shouldReduce ? undefined : { opacity: 0.2 }}
              animate={shouldReduce ? undefined : { opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            />
          )
        })}

        <motion.circle
          cx="100"
          cy="100"
          r="4"
          fill="#E0FEFF"
          initial={shouldReduce ? undefined : { opacity: 0.6 }}
          animate={shouldReduce ? undefined : { opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          filter="url(#text-glow)"
        />

        <motion.text
          x="100"
          y="95"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#F5F5F5"
          fontFamily="'Space Grotesk', system-ui, sans-serif"
          fontWeight="700"
          fontSize="36"
          letterSpacing="-1"
          initial={shouldReduce ? undefined : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          filter="url(#text-glow)"
        >
          LL
          <tspan fill="#E0FEFF">Who</tspan>
          <tspan fill="#F5F5F5">?</tspan>
        </motion.text>

        <motion.text
          x="100"
          y="118"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#888888"
          fontFamily="'JetBrains Mono', monospace"
          fontWeight="400"
          fontSize="8"
          letterSpacing="3"
          initial={shouldReduce ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          AI STACK LAB
        </motion.text>
      </svg>

      <motion.div
        className="absolute inset-0 rounded-full"
        initial={shouldReduce ? undefined : { opacity: 0 }}
        animate={shouldReduce ? undefined : { opacity: [0, 0.08, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, #E0FEFF 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
