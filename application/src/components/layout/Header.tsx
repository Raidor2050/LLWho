import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Button } from '@/components/ui/Button'

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'harnesses', label: 'Harnesses' },
  { id: 'providers', label: 'Providers' },
  { id: 'local', label: 'Local AI' },
  { id: 'stack', label: 'Your Stack' },
]

interface HeaderProps {
  activeSection: string
  onNavigate: (section: string) => void
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const shouldReduce = useReducedMotion()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-1/80 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="font-display font-bold text-lg text-text-primary">
            LL<span className="text-accent">Who</span>?
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                'px-3 py-1.5 text-sm font-body font-medium rounded-button transition-colors duration-fast cursor-pointer',
                activeSection === item.id
                  ? 'text-text-primary bg-surface-3'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-3/50'
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigate('stack')}
          >
            Build Stack
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduce ? undefined : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduce ? undefined : { opacity: 0, height: 0 }}
            className="md:hidden bg-surface-1 border-b border-border-subtle overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id)
                    setMobileOpen(false)
                  }}
                  className={cn(
                    'block w-full text-left px-3 py-2 text-sm font-body rounded-button transition-colors cursor-pointer',
                    activeSection === item.id
                      ? 'text-text-primary bg-surface-3'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-3/50'
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
