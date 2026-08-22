import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { StaggerList, StaggerItem } from '@/components/animations/StaggerList'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { runtimes } from '@/data/runtimes'
import { modelFamilies } from '@/data/models'
import { useAppStore } from '@/stores/app-store'
import { ExternalLink, Download, X, Monitor, Cpu } from 'lucide-react'
import { GitHubIcon } from '@/components/icons/GitHubIcon'
import type { Runtime, ModelFamily } from '@/types'

const difficultyColors = {
  1: 'success' as const,
  2: 'success' as const,
  3: 'warning' as const,
  4: 'error' as const,
  5: 'error' as const,
}

const difficultyLabels: Record<number, string> = {
  1: 'Beginner',
  2: 'Easy',
  3: 'Intermediate',
  4: 'Advanced',
  5: 'Expert',
}

export function LocalRuntimeExplorer({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [search, setSearch] = useState('')
  const [selectedRuntime, setSelectedRuntime] = useState<Runtime | null>(null)
  const [selectedModel, setSelectedModel] = useState<ModelFamily | null>(null)
  const shouldReduce = useReducedMotion()
  const { setRuntime, setLocalModel } = useAppStore()

  const filtered = runtimes.filter((r) =>
    search === '' ||
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    r.description.toLowerCase().includes(search.toLowerCase())
  )

  const handleSelectRuntime = (runtime: Runtime) => {
    setSelectedRuntime(runtime)
  }

  const handleConfirmRuntime = () => {
    if (selectedRuntime) {
      setRuntime(selectedRuntime)
      setSelectedRuntime(null)
    }
  }

  const handleSelectModel = (model: ModelFamily) => {
    setSelectedModel(model)
  }

  const handleConfirmModel = () => {
    if (selectedModel) {
      setLocalModel(selectedModel)
      onNavigate('stack')
    }
  }

  const runtimeSelected = useAppStore((s) => s.stack.runtime)

  return (
    <section className="py-24 px-4" id="runtimes">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              Local Inference
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              Run Models on Your Machine
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              Choose a runtime to run open-weight models locally. Your data stays on your device, with no API costs after setup.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-8">
            <Input
              placeholder="Search runtimes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </ScrollReveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.04}>
          {filtered.map((runtime) => {
            const isSelected = runtimeSelected?.id === runtime.id
            return (
              <StaggerItem key={runtime.id}>
                <Card
                  hover
                  selected={isSelected}
                  onClick={() => handleSelectRuntime(runtime)}
                  className="h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display font-semibold text-sm text-text-primary">
                      {runtime.name}
                    </h3>
                    <Badge variant={difficultyColors[runtime.difficulty]}>
                      {difficultyLabels[runtime.difficulty]}
                    </Badge>
                  </div>

                  <p className="text-xs text-text-secondary font-body mb-3 line-clamp-2">
                    {runtime.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {runtime.windows && <Badge variant="default">Windows</Badge>}
                    {runtime.macos && <Badge variant="default">macOS</Badge>}
                    {runtime.linux && <Badge variant="default">Linux</Badge>}
                    {runtime.apiSupport && <Badge variant="accent">API</Badge>}
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-body">
                      <Monitor size={10} className="text-text-tertiary" />
                      <span className="text-text-tertiary">RAM:</span>
                      <span className="text-text-secondary font-mono text-[10px]">{runtime.ramRequirements}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-body">
                      <Cpu size={10} className="text-text-tertiary" />
                      <span className="text-text-tertiary">GPU:</span>
                      <span className="text-text-secondary font-mono text-[10px]">{runtime.gpuSupport}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {runtime.modelFormats.map((fmt) => (
                      <Badge key={fmt} variant="default">{fmt}</Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 mt-auto">
                    <a
                      href={runtime.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                    >
                      <ExternalLink size={10} />
                      Website
                    </a>
                    {runtime.github && (
                      <a
                        href={runtime.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                      >
                        <GitHubIcon size={10} />
                        GitHub
                      </a>
                    )}
                    <a
                      href={runtime.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                    >
                      <Download size={10} />
                      Download
                    </a>
                  </div>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerList>

        <AnimatePresence>
          {selectedRuntime && (
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
              onClick={() => setSelectedRuntime(null)}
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
                      {selectedRuntime.name}
                    </h3>
                    <p className="text-sm text-text-secondary font-body mt-1">
                      {selectedRuntime.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedRuntime(null)}
                    className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Platforms</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedRuntime.windows && <Badge variant="default">Windows</Badge>}
                      {selectedRuntime.macos && <Badge variant="default">macOS</Badge>}
                      {selectedRuntime.linux && <Badge variant="default">Linux</Badge>}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Hardware Requirements</h4>
                    <div className="space-y-1.5">
                      <div className="text-sm text-text-secondary font-body">
                        <span className="text-text-tertiary">CPU:</span>{' '}
                        <span className="font-mono text-[11px]">{selectedRuntime.cpuRequirements}</span>
                      </div>
                      <div className="text-sm text-text-secondary font-body">
                        <span className="text-text-tertiary">RAM:</span>{' '}
                        <span className="font-mono text-[11px]">{selectedRuntime.ramRequirements}</span>
                      </div>
                      <div className="text-sm text-text-secondary font-body">
                        <span className="text-text-tertiary">GPU:</span>{' '}
                        <span className="font-mono text-[11px]">{selectedRuntime.gpuSupport}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Pros</h4>
                    <ul className="space-y-1">
                      {selectedRuntime.pros.map((p) => (
                        <li key={p} className="text-sm text-text-secondary font-body flex items-start gap-2">
                          <span className="text-emerald-400 mt-0.5">+</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Cons</h4>
                    <ul className="space-y-1">
                      {selectedRuntime.cons.map((c) => (
                        <li key={c} className="text-sm text-text-secondary font-body flex items-start gap-2">
                          <span className="text-red-400 mt-0.5">-</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Supported Formats</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedRuntime.modelFormats.map((fmt) => (
                        <Badge key={fmt} variant="default">{fmt}</Badge>
                      ))}
                    </div>
                  </div>

                  {selectedRuntime.apiSupport && (
                    <div>
                      <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">API Endpoint</h4>
                      <code className="block text-xs font-mono text-accent-dim bg-surface-1 p-3 rounded border border-border-subtle">
                        {selectedRuntime.apiEndpoint}
                      </code>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleConfirmRuntime} className="flex-1">
                      Choose This Runtime
                    </Button>
                    <a
                      href={selectedRuntime.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="secondary">
                        <Download size={14} />
                        Download
                      </Button>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {runtimeSelected && (
          <ScrollReveal className="mt-16">
            <div className="text-center mb-8">
              <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
                Choose a Model
              </p>
              <h3 className="font-display font-bold text-display-md tracking-tight mb-2">
                Pick a Model Family
              </h3>
              <p className="text-text-secondary font-body max-w-md mx-auto text-sm">
                Select an open-weight model family to run with {runtimeSelected.name}. All models run entirely on your hardware.
              </p>
            </div>

            <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.04}>
              {modelFamilies.map((model) => {
                const isModelSelected = selectedModel?.id === model.id
                return (
                  <StaggerItem key={model.id}>
                    <Card
                      hover
                      selected={isModelSelected}
                      onClick={() => handleSelectModel(model)}
                      className="h-full"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-display font-semibold text-sm text-text-primary">
                            {model.name}
                          </h3>
                          <p className="text-xs text-text-tertiary font-body">{model.creator}</p>
                        </div>
                        <Badge variant="accent">v{model.latestVersion}</Badge>
                      </div>

                      <p className="text-xs text-text-secondary font-body mb-3">
                        {model.bestFor}
                      </p>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {model.sizes.slice(0, 5).map((size) => (
                          <Badge key={size} variant="default">{size}</Badge>
                        ))}
                        {model.sizes.length > 5 && (
                          <Badge variant="default">+{model.sizes.length - 5}</Badge>
                        )}
                      </div>

                      <div className="text-xs text-text-tertiary font-body">
                        <span className="text-text-muted">License:</span>{' '}
                        <span className="font-mono text-[10px]">{model.license}</span>
                      </div>
                    </Card>
                  </StaggerItem>
                )
              })}
            </StaggerList>

            {selectedModel && (
              <div className="flex justify-center mt-8">
                <Button onClick={handleConfirmModel} size="lg">
                  Confirm {selectedModel.name} — Build My Stack
                </Button>
              </div>
            )}
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
