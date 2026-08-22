import { useState } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useAppStore } from '@/stores/app-store'
import { Layers, Cpu, Cloud, HardDrive, RefreshCw, Check, ArrowRight, Copy, CheckCheck, Terminal, Download } from 'lucide-react'
import type { StackSelection } from '@/types'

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

function generateInstallScript(stack: StackSelection): string {
  const lines: string[] = ['#!/usr/bin/env bash', '# Auto-generated AI stack install script', 'set -euo pipefail', '']

  lines.push('# ===========================================')
  lines.push('# 1. Install Harness')
  lines.push('# ===========================================')

  if (stack.harness) {
    const id = stack.harness.id
    const installMap: Record<string, string> = {
      'claude-code': 'npm install -g @anthropic-ai/claude-code',
      'codex-cli': 'curl -fsSL https://chatgpt.com/codex/install.sh | sh',
      'opencode': 'curl -fsSL https://opencode.ai/install | bash',
      'aider': 'pip install aider-chat',
      'gemini-cli': 'npm install -g @google/gemini-cli',
      'cline': 'echo "VS Code extension - install from marketplace"',
      'roo-code': 'echo "VS Code extension - install from marketplace"',
      'continue': 'echo "VS Code/JetBrains extension"',
      'kilo-code': 'echo "VS Code extension"',
      'cursor': 'echo "Download from cursor.com"',
      'windsurf': 'echo "Download from windsurf.com"',
      'openhands': 'pip install openhands',
      'goose': 'brew install block/tap/goose',
      'openclaw': 'npm install -g openclaw@latest && openclaw onboard',
      'hermes-agent': 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash',
    }
    lines.push(installMap[id] ?? `echo "Install ${stack.harness.name}"`)
  }

  lines.push('')
  lines.push('# ===========================================')
  lines.push('# 2. Install Runtime (for local models)')
  lines.push('# ===========================================')

  if (stack.runtime) {
    const id = stack.runtime.id
    const runtimeMap: Record<string, string> = {
      'ollama': 'curl -fsSL https://ollama.com/install.sh | sh',
      'lm-studio': 'echo "Download from lmstudio.ai/download"',
      'llamacpp': `git clone https://github.com/ggerganov/llama.cpp.git
cd llama.cpp
cmake -B build
cmake --build build --config Release
cd ..`,
      'jan': 'echo "Download from jan.ai"',
      'gpt4all': 'echo "Download from gpt4all.io"',
      'localai': `curl -fsSL https://raw.githubusercontent.com/mudler/LocalAI/master/docs/Install.md | bash`,
      'open-webui': `docker run -d -p 8080:8080 --add-host=host.docker.internal:host-gateway \\
  -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main`,
      'koboldcpp': 'echo "Download from GitHub releases"',
      'vllm': 'pip install vllm',
    }
    lines.push(runtimeMap[id] ?? `echo "Install ${stack.runtime.name}"`)
  }

  lines.push('')
  lines.push('# ===========================================')
  lines.push('# 3. Pull Local Model (if applicable)')
  lines.push('# ===========================================')

  if (stack.localModel && stack.runtime?.id === 'ollama') {
    lines.push(`ollama pull ${stack.localModel.name.toLowerCase()}`)
  } else if (stack.localModel) {
    lines.push(`echo "Download ${stack.localModel.name} manually for ${stack.runtime?.name ?? 'your runtime'}"`)
  } else {
    lines.push('# No local model selected')
  }

  lines.push('')
  lines.push('# ===========================================')
  lines.push('# 4. Configure API Keys (if using cloud providers)')
  lines.push('# ===========================================')

  if (stack.provider) {
    const id = stack.provider.id
    const envMap: Record<string, { env: string; url: string }> = {
      'openai': {
        env: 'export OPENAI_API_KEY="your-api-key-here"',
        url: 'https://platform.openai.com/api-keys',
      },
      'anthropic': {
        env: 'export ANTHROPIC_API_KEY="your-api-key-here"',
        url: 'https://console.anthropic.com',
      },
      'google-gemini': {
        env: 'export GEMINI_API_KEY="your-api-key-here"',
        url: 'https://aistudio.google.com/app/apikey',
      },
      'deepseek': {
        env: 'export DEEPSEEK_API_KEY="your-api-key-here"',
        url: 'https://platform.deepseek.com/api_keys',
      },
      'mistral': {
        env: 'export MISTRAL_API_KEY="your-api-key-here"',
        url: 'https://console.mistral.ai',
      },
      'groq': {
        env: 'export GROQ_API_KEY="your-api-key-here"',
        url: 'https://console.groq.com/keys',
      },
      'openrouter': {
        env: 'export OPENROUTER_API_KEY="your-api-key-here"',
        url: 'https://openrouter.ai/keys',
      },
      'together-ai': {
        env: 'export TOGETHER_API_KEY="your-api-key-here"',
        url: 'https://api.together.xyz/settings/api-keys',
      },
      'fireworks-ai': {
        env: 'export FIREWORKS_API_KEY="your-api-key-here"',
        url: 'https://fireworks.ai/account/api-keys',
      },
    }

    const configured = envMap[id]
    if (configured) {
      lines.push(`# Get your API key from: ${configured.url}`)
      lines.push(configured.env)
    } else {
      const envName = stack.provider.name.toUpperCase().replace(/[^A-Z0-9]/g, '_') + '_API_KEY'
      lines.push(`export ${envName}="your-api-key-here"`)
    }
  } else {
    lines.push('# No cloud provider selected')
  }

  lines.push('')
  lines.push('# ===========================================')
  lines.push('# Done!')
  lines.push('# ===========================================')
  lines.push('echo "✅ AI stack installation complete!"')

  return lines.join('\n')
}

export function StackBuilder({ onNavigate }: StackBuilderProps) {
  const { stack, resetStack } = useAppStore()
  const shouldReduce = useReducedMotion()
  const [copiedScript, setCopiedScript] = useState(false)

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
    const script = generateInstallScript(stack)
    await navigator.clipboard.writeText(script)
    setCopiedScript(true)
    setTimeout(() => setCopiedScript(false), 2000)
  }

  const handleDownloadScript = () => {
    const script = generateInstallScript(stack)
    const blob = new Blob([script], { type: 'text/x-shellscript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'setup-ai-stack.sh'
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
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-card bg-surface-2 text-accent">
                    <Terminal size={16} />
                  </div>
                  <p className="font-display font-semibold text-sm text-text-primary">
                    Your Install Script
                  </p>
                </div>

                <div className="bg-surface-1 border border-border-subtle rounded-card overflow-hidden">
                  <pre className="p-4 overflow-x-auto max-h-80 overflow-y-auto">
                    <code className="text-xs font-mono text-accent-dim leading-relaxed whitespace-pre">
                      {generateInstallScript(stack)}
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
                    Download .sh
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
