import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { StaggerList, StaggerItem } from '@/components/animations/StaggerList'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { harnesses } from '@/data/harnesses'
import { useAppStore } from '@/stores/app-store'
import { ExternalLink, Terminal, Code, Puzzle, Server, X } from 'lucide-react'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import type { Harness } from '@/types'

const categoryIcons = {
  terminal: Terminal,
  ide: Code,
  extension: Puzzle,
  platform: Server,
}

const categoryLabels = {
  terminal: 'Terminal',
  ide: 'IDE',
  extension: 'Extension',
  platform: 'Platform',
}

const difficultyColors = {
  beginner: 'success' as const,
  intermediate: 'warning' as const,
  advanced: 'error' as const,
}

export function HarnessExplorer({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [selectedHarness, setSelectedHarness] = useState<Harness | null>(null)
  const shouldReduce = useReducedMotion()
  const { setHarness } = useAppStore()

  const filtered = useMemo(() => {
    return harnesses.filter((h) => {
      const matchesSearch = search === '' ||
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        h.description.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = categoryFilter === 'all' || h.category === categoryFilter
      return matchesSearch && matchesCategory
    })
  }, [search, categoryFilter])

  const handleSelect = (harness: Harness) => {
    setSelectedHarness(harness)
  }

  const handleConfirm = () => {
    if (selectedHarness) {
      setHarness(selectedHarness)
      onNavigate('providers')
    }
  }

  return (
    <section className="py-24 px-4" id="harnesses">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              Step 1
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              Choose Your Harness
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              A harness is the software environment that organizes how an AI model interacts with your code, files, and tools.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="flex-1">
              <Input
                placeholder="Search harnesses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {['all', 'terminal', 'ide', 'extension', 'platform'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-body font-medium rounded-button border transition-colors cursor-pointer ${
                    categoryFilter === cat
                      ? 'border-accent text-accent bg-accent/10'
                      : 'border-border-default text-text-secondary hover:text-text-primary hover:border-border-strong'
                  }`}
                >
                  {cat === 'all' ? 'All' : categoryLabels[cat as keyof typeof categoryLabels]}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.04}>
          {filtered.map((harness) => {
            const Icon = categoryIcons[harness.category]
            const isSelected = selectedHarness?.id === harness.id
            return (
              <StaggerItem key={harness.id}>
                <Card
                  hover
                  selected={isSelected}
                  onClick={() => handleSelect(harness)}
                  className="h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded bg-surface-2">
                        <Icon size={14} className="text-text-tertiary" />
                      </div>
                      <h3 className="font-display font-semibold text-sm text-text-primary">
                        {harness.name}
                      </h3>
                    </div>
                    <Badge variant={difficultyColors[harness.difficulty]}>
                      {harness.difficulty}
                    </Badge>
                  </div>

                  <p className="text-xs text-text-secondary font-body mb-3 line-clamp-2">
                    {harness.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {harness.openSource ? (
                      <Badge variant="accent">Open Source</Badge>
                    ) : (
                      <Badge>Proprietary</Badge>
                    )}
                    {harness.localSupport && <Badge variant="success">Local Models</Badge>}
                    <Badge variant="default">{categoryLabels[harness.category]}</Badge>
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <a
                      href={harness.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                    >
                      <ExternalLink size={10} />
                      Website
                    </a>
                    {harness.github && (
                      <a
                        href={harness.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                      >
                        <GitHubIcon size={10} />
                        GitHub
                      </a>
                    )}
                  </div>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerList>

        <AnimatePresence>
          {selectedHarness && (
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
              onClick={() => setSelectedHarness(null)}
            >
              <motion.div
                initial={shouldReduce ? undefined : { scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={shouldReduce ? undefined : { scale: 0.95, opacity: 0 }}
                className="bg-surface-2 border border-border-default rounded-card p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display font-bold text-lg text-text-primary">
                      {selectedHarness.name}
                    </h3>
                    <p className="text-sm text-text-secondary font-body mt-1">
                      {selectedHarness.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedHarness(null)}
                    className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Strengths</h4>
                    <ul className="space-y-1">
                      {selectedHarness.strengths.map((s) => (
                        <li key={s} className="text-sm text-text-secondary font-body flex items-start gap-2">
                          <span className="text-emerald-400 mt-0.5">+</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Weaknesses</h4>
                    <ul className="space-y-1">
                      {selectedHarness.weaknesses.map((w) => (
                        <li key={w} className="text-sm text-text-secondary font-body flex items-start gap-2">
                          <span className="text-red-400 mt-0.5">-</span>
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Best For</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedHarness.bestFor.map((b) => (
                        <Badge key={b} variant="accent">{b}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Installation</h4>
                    <code className="block text-xs font-mono text-accent-dim bg-surface-1 p-3 rounded border border-border-subtle overflow-x-auto">
                      {selectedHarness.installation}
                    </code>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleConfirm} className="flex-1">
                      Add to Stack
                    </Button>
                    <a
                      href={selectedHarness.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="secondary">
                        <ExternalLink size={14} />
                        Visit
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
