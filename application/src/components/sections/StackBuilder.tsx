import { useState, useMemo } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAppStore } from '@/stores/app-store'
import { generateInstallScript, scriptFilename, detectOs } from '@/lib/install-script'
import type { TargetOs } from '@/lib/install-script'
import { Layers, Cpu, Cloud, HardDrive, RefreshCw, Check, ArrowRight, Copy, CheckCheck, Terminal, Download, Apple, LayoutGrid, Monitor } from 'lucide-react'

interface StackBuilderProps {
  onNavigate: (section: string) => void
}

interface StackLayer {
  id: string
  label: string
  icon: typeof Layers
  value: string | null
  section: string
  color: string
}

const osOptions: Array<{ id: TargetOs; label: string; icon: typeof Terminal }> = [
  { id: 'macos', label: 'macOS', icon: Apple },
  { id: 'linux', label: 'Linux', icon: Terminal },
  { id: 'windows', label: 'Windows', icon: LayoutGrid },
]

const osLabels: Record<TargetOs, string> = {
  macos: 'macOS',
  linux: 'Linux',
  windows: 'Windows',
}

export function StackBuilder({ onNavigate }: StackBuilderProps) {
  const { stack, resetStack } = useAppStore()
  const shouldReduce = useReducedMotion()
  const [copiedScript, setCopiedScript] = useState(false)
  const [targetOs, setTargetOs] = useState<TargetOs>(() => detectOs())
  const [folder, setFolder] = useState('~/ai-stack')

  const installScript = useMemo(
    () => generateInstallScript(stack, targetOs, folder),
    [stack, targetOs, folder]
  )

  const isApiPath = stack.provider !== null
  const isLocalPath = stack.runtime !== null

  const layers: StackLayer[] = [
    {
      id: 'harness',
      label: 'Harness',
      icon: Cpu,
      value: stack.harness?.name ?? null,
      section: 'harnesses',
      color: 'text-accent',
    },
    {
      id: 'source',
      label: 'Model Source',
      icon: isLocalPath ? HardDrive : Cloud,
      value: isApiPath ? 'API' : isLocalPath ? 'Local' : null,
      section: 'providers',
      color: isApiPath ? 'text-blue-400' : isLocalPath ? 'text-purple-400' : 'text-text-secondary',
    },
    ...(isApiPath
      ? [
          {
            id: 'provider',
            label: 'Provider',
            icon: Cloud,
            value: stack.provider?.name ?? null,
            section: 'providers',
            color: 'text-blue-400',
          },
        ]
      : isLocalPath
        ? [
            {
              id: 'runtime',
              label: 'Runtime',
              icon: HardDrive,
              value: stack.runtime?.name ?? null,
              section: 'runtimes',
              color: 'text-purple-400',
            },
          ]
        : []),
    {
      id: 'model',
      label: 'Model',
      icon: Layers,
      value: stack.model ?? stack.localModel?.name ?? null,
      section: isApiPath ? 'providers' : 'runtimes',
      color: 'text-emerald-400',
    },
  ]

  const filledLayers = layers.filter((l) => l.value !== null).length
  const totalLayers = layers.length
  const isComplete = filledLayers === totalLayers

  const handleCopyScript = async () => {
    await navigator.clipboard.writeText(installScript)
    setCopiedScript(true)
    setTimeout(() => setCopiedScript(false), 2000)
  }

  const handleDownloadScript = () => {
    const blob = new Blob([installScript], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = scriptFilename(targetOs)
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <section className="py-24 px-4" id="stack">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-body text-accent tracking-widest uppercase mb-3">
              Step {isComplete ? '4' : '3'}
            </p>
            <h2 className="font-display font-bold text-display-xl tracking-tight mb-4">
              Your AI Stack
            </h2>
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              See how your selections connect. Each layer builds on the one above it.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="space-y-0">
            {layers.map((layer, i) => {
              const Icon = layer.icon
              const isSelected = layer.value !== null
              const isLast = i === layers.length - 1

              return (
                <div key={layer.id}>
                  <motion.div
                    initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: shouldReduce ? 0 : i * 0.1, duration: 0.4 }}
                  >
                    <Card
                      variant={isSelected ? 'raised' : 'sunken'}
                      className="relative"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded-card ${
                              isSelected ? 'bg-surface-2' : 'bg-surface-1'
                            } ${layer.color}`}
                          >
                            <Icon size={16} />
                          </div>
                          <div>
                            <p className="text-xs font-mono text-text-muted uppercase tracking-wider">
                              {layer.label}
                            </p>
                            {isSelected ? (
                              <p className={`text-sm font-display font-semibold ${layer.color}`}>
                                {layer.value}
                              </p>
                            ) : (
                              <p className="text-sm font-body text-text-muted">
                                Not selected
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {isSelected && (
                            <Badge variant="success">
                              <Check size={10} className="mr-1" />
                              Set
                            </Badge>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onNavigate(layer.section)}
                          >
                            {isSelected ? 'Edit' : 'Select'}
                            <ArrowRight size={12} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>

                  {!isLast && (
                    <div className="flex justify-center py-1">
                      <motion.div
                        initial={shouldReduce ? undefined : { scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: shouldReduce ? 0 : i * 0.1 + 0.2,
                          duration: 0.3,
                        }}
                        className="w-px h-6 bg-gradient-to-b from-border-default to-border-subtle origin-top"
                      />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </ScrollReveal>

        {isComplete && (
          <ScrollReveal>
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-8"
            >
              <Card variant="raised" className="border-accent/20 bg-accent/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-card bg-accent/10 text-accent">
                    <Check size={18} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-accent">
                      Stack Complete
                    </p>
                    <p className="text-xs font-body text-text-secondary">
                      You've built a full AI development stack.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </ScrollReveal>
        )}

        {isComplete && (
          <ScrollReveal>
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-6"
            >
              <Card variant="raised">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-card bg-surface-2 text-accent">
                    <Monitor size={16} />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-text-primary">
                      Install On Your System
                    </p>
                    <p className="text-xs font-body text-text-secondary">
                      Pick your operating system — we generate a matching script.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  {osOptions.map((opt) => {
                    const Icon = opt.icon
                    const isActive = targetOs === opt.id
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setTargetOs(opt.id)}
                        className={`inline-flex flex-col items-center justify-center gap-1.5 py-3 rounded-button border transition-colors cursor-pointer ${
                          isActive
                            ? 'border-accent text-accent bg-accent/10'
                            : 'border-border-default text-text-secondary hover:text-text-primary hover:border-border-strong'
                        }`}
                      >
                        <Icon size={18} />
                        <span className="text-xs font-body font-medium">{opt.label}</span>
                      </button>
                    )
                  })}
                </div>

                <label
                  htmlFor="stack-folder"
                  className="block text-xs font-mono text-text-muted uppercase tracking-wider mb-1.5"
                >
                  Installation Folder
                </label>
                <Input
                  id="stack-folder"
                  placeholder={targetOs === 'windows' ? '~\\ai-stack' : '~/ai-stack'}
                  value={folder}
                  onChange={(e) => setFolder(e.target.value)}
                />
                <p className="text-xs font-body text-text-muted mt-2">
                  Created automatically if missing. The script runs inside this directory;
                  system tools are installed globally where appropriate.
                </p>
              </Card>
            </motion.div>
          </ScrollReveal>
        )}

        {isComplete && (
          <ScrollReveal>
            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="mt-6"
            >
              <Card variant="raised">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-card bg-surface-2 text-accent">
                      <Terminal size={16} />
                    </div>
                    <div>
                      <p className="font-display font-semibold text-sm text-text-primary">
                        Your {osLabels[targetOs]} Install Script
                      </p>
                      <p className="text-xs font-body text-text-secondary font-mono">
                        {scriptFilename(targetOs)}
                      </p>
                    </div>
                  </div>
                  <Badge variant="accent">{targetOs === 'windows' ? 'PowerShell' : 'Bash'}</Badge>
                </div>

                <div className="bg-surface-1 border border-border-subtle rounded-card overflow-hidden">
                  <pre className="p-4 overflow-x-auto max-h-80 overflow-y-auto">
                    <code className="text-xs font-mono text-accent-dim leading-relaxed whitespace-pre">
                      {installScript}
                    </code>
                  </pre>
                </div>

                <div className="flex gap-3 mt-4">
                  <Button variant="ghost" size="sm" onClick={handleCopyScript}>
                    {copiedScript ? (
                      <>
                        <CheckCheck size={14} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        Copy Script
                      </>
                    )}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleDownloadScript}>
                    <Download size={14} />
                    Download {scriptFilename(targetOs)}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </ScrollReveal>
        )}

        <ScrollReveal>
          <div className="mt-8 flex justify-center">
            <Button
              variant="danger"
              size="sm"
              onClick={resetStack}
            >
              <RefreshCw size={14} />
              Reset Stack
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
