import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { StaggerList, StaggerItem } from '@/components/animations/StaggerList'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { providers } from '@/data/providers'
import { useAppStore } from '@/stores/app-store'
import { ExternalLink, Key, X } from 'lucide-react'
import type { Provider } from '@/types'

export function ProviderExplorer({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [search, setSearch] = useState('')
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
  const shouldReduce = useReducedMotion()
  const { setProvider } = useAppStore()

  const filtered = useMemo(() => {
    if (search === '') return providers
    return providers.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    )
  }, [search])

  const handleSelect = (provider: Provider) => {
    setSelectedProvider(provider)
  }

  const handleConfirm = () => {
    if (selectedProvider) {
      setProvider(selectedProvider)
      onNavigate('stack')
    }
  }

  return (
    <section className="py-24 px-4" id="providers">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              Step 2
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              Choose Your Provider
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              A provider is the company that hosts the AI model and serves it through an API.
              You pay per use, or use their free tier.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mb-8 max-w-md mx-auto">
            <Input
              placeholder="Search providers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </ScrollReveal>

        <StaggerList className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" staggerDelay={0.04}>
          {filtered.map((provider) => (
            <StaggerItem key={provider.id}>
              <Card
                hover
                selected={selectedProvider?.id === provider.id}
                onClick={() => handleSelect(provider)}
                className="h-full"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display font-semibold text-base text-text-primary">
                    {provider.name}
                  </h3>
                  {provider.openWeight && <Badge variant="accent">Open Weight</Badge>}
                </div>

                <p className="text-xs text-text-secondary font-body mb-3">
                  {provider.description}
                </p>

                <div className="space-y-2 mb-3">
                  {provider.majorModels.slice(0, 3).map((model) => (
                    <div key={model.name} className="flex items-center justify-between text-xs">
                      <span className="font-mono text-text-secondary">{model.name}</span>
                      <span className="font-mono text-text-tertiary">
                        ${model.inputCost.toFixed(2)}/${model.outputCost.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {provider.freeTier && <Badge variant="success">Free Tier</Badge>}
                  {provider.apiAvailable && <Badge variant="accent">API</Badge>}
                </div>

                <div className="flex gap-2 mt-auto">
                  <a
                    href={provider.apiKeyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                  >
                    <Key size={10} />
                    Get API Key
                  </a>
                  <a
                    href={provider.apiDocsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs text-text-tertiary hover:text-accent transition-colors"
                  >
                    <ExternalLink size={10} />
                    Docs
                  </a>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerList>

        <AnimatePresence>
          {selectedProvider && (
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduce ? undefined : { opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
              onClick={() => setSelectedProvider(null)}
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
                      {selectedProvider.name}
                    </h3>
                    <p className="text-sm text-text-secondary font-body mt-1">
                      {selectedProvider.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedProvider(null)}
                    className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Models & Pricing</h4>
                    <div className="space-y-2">
                      {selectedProvider.majorModels.map((model) => (
                        <div key={model.name} className="flex items-center justify-between p-2 rounded bg-surface-1 border border-border-subtle">
                          <div>
                            <span className="text-sm font-mono text-text-primary">{model.name}</span>
                            <span className="text-xs text-text-tertiary ml-2">{model.context}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-mono text-text-secondary">
                              In: ${model.inputCost.toFixed(2)} / Out: ${model.outputCost.toFixed(2)}
                            </div>
                            <div className="text-xs text-text-tertiary">{model.bestFor}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedProvider.freeTier && (
                    <div>
                      <h4 className="text-xs font-display font-semibold text-text-tertiary uppercase tracking-wider mb-2">Free Tier</h4>
                      <p className="text-sm text-text-secondary font-body">{selectedProvider.freeTier}</p>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleConfirm} className="flex-1">
                      Add to Stack
                    </Button>
                    <a href={selectedProvider.apiKeyUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="secondary">
                        <Key size={14} />
                        Get API Key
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
