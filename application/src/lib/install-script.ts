import type { StackSelection } from '@/types'

export type TargetOs = 'windows' | 'macos' | 'linux'

export interface InstallCommand {
  cmd?: string
  manual?: string
  requires?: string[]
  warning?: string
  after?: string[]
}

type CommandMap = Record<TargetOs, InstallCommand>

const crossPlatform = (entry: InstallCommand): CommandMap => ({
  macos: entry,
  linux: entry,
  windows: entry,
})

const harnessInstalls: Record<string, CommandMap> = {
  'claude-code': {
    macos: { cmd: 'curl -fsSL https://claude.ai/install.sh | bash' },
    linux: { cmd: 'curl -fsSL https://claude.ai/install.sh | bash' },
    windows: { cmd: 'irm https://claude.ai/install.ps1 | iex' },
  },
  'codex-cli': {
    macos: { cmd: 'curl -fsSL https://chatgpt.com/codex/install.sh | sh' },
    linux: { cmd: 'curl -fsSL https://chatgpt.com/codex/install.sh | sh' },
    windows: { cmd: 'irm https://chatgpt.com/codex/install.ps1 | iex' },
  },
  'opencode': {
    macos: { cmd: 'curl -fsSL https://opencode.ai/install | bash' },
    linux: { cmd: 'curl -fsSL https://opencode.ai/install | bash' },
    windows: {
      cmd: 'npm install -g opencode-ai',
      requires: ['node', 'npm'],
      warning: 'Native Windows support is newer than macOS/Linux; WSL is recommended if you hit issues.',
    },
  },
  'aider': {
    macos: { cmd: 'curl -LsSf https://aider.chat/install.sh | sh' },
    linux: { cmd: 'curl -LsSf https://aider.chat/install.sh | sh' },
    windows: { cmd: 'irm https://aider.chat/install.ps1 | iex' },
  },
  'gemini-cli': crossPlatform({
    cmd: 'npm install -g @google/gemini-cli',
    requires: ['node', 'npm'],
  }),
  'cline': crossPlatform({
    cmd: 'code --install-extension saoudrizwan.claude-dev',
    requires: ['code'],
  }),
  'roo-code': crossPlatform({
    cmd: 'code --install-extension RooVeterinaryInc.roo-cline',
    requires: ['code'],
    warning: 'Roo Code was discontinued in May 2026; consider Cline instead.',
  }),
  'continue': crossPlatform({
    cmd: 'code --install-extension Continue.continue',
    requires: ['code'],
  }),
  'kilo-code': crossPlatform({
    cmd: 'code --install-extension kilocode.Kilo-Code',
    requires: ['code'],
  }),
  'cursor': crossPlatform({
    manual: 'Cursor installs via its desktop app - download it from https://cursor.com/download',
  }),
  'windsurf': crossPlatform({
    manual: 'Windsurf is now Devin Desktop - download it from https://devin.ai/download',
  }),
  'openhands': {
    macos: { cmd: 'uv tool install openhands --python 3.12', requires: ['uv'] },
    linux: { cmd: 'uv tool install openhands --python 3.12', requires: ['uv'] },
    windows: {
      manual: 'OpenHands requires WSL2 on Windows. Inside WSL run: curl -LsSf https://astral.sh/uv/install.sh | sh && uv tool install openhands --python 3.12',
    },
  },
  'goose': {
    macos: { cmd: 'curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | bash' },
    linux: { cmd: 'curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | bash' },
    windows: { cmd: 'irm https://raw.githubusercontent.com/aaif-goose/goose/main/download_cli.ps1 | iex' },
  },
  'openclaw': {
    macos: { cmd: 'curl -fsSL https://openclaw.ai/install.sh | bash' },
    linux: { cmd: 'curl -fsSL https://openclaw.ai/install.sh | bash' },
    windows: { cmd: 'iwr -useb https://openclaw.ai/install.ps1 | iex' },
  },
  'hermes-agent': {
    macos: { cmd: 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash', requires: ['git'] },
    linux: { cmd: 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash', requires: ['git'] },
    windows: { cmd: 'iex (irm https://hermes-agent.nousresearch.com/install.ps1)', requires: ['git'] },
  },
}

const runtimeInstalls: Record<string, CommandMap> = {
  'ollama': {
    macos: { cmd: 'curl -fsSL https://ollama.com/install.sh | sh' },
    linux: { cmd: 'curl -fsSL https://ollama.com/install.sh | sh' },
    windows: { cmd: 'irm https://ollama.com/install.ps1 | iex' },
  },
  'lm-studio': {
    macos: {
      cmd: 'curl -fsSL https://lmstudio.ai/install.sh | bash',
      after: ['Headless daemon installed. The desktop app is optional: https://lmstudio.ai'],
    },
    linux: {
      cmd: 'curl -fsSL https://lmstudio.ai/install.sh | bash',
      after: ['Headless daemon installed. The desktop AppImage is optional: https://lmstudio.ai'],
    },
    windows: {
      cmd: 'irm https://lmstudio.ai/install.ps1 | iex',
      after: ['Headless daemon installed. The desktop app is optional: https://lmstudio.ai'],
    },
  },
  'llamacpp': {
    macos: { cmd: 'brew install llama.cpp', requires: ['brew'] },
    linux: {
      cmd: 'sudo apt-get update && sudo apt-get install -y llama.cpp',
      warning: 'Uses apt (Ubuntu/Debian). Other distros: grab a release tarball from https://github.com/ggml-org/llama.cpp/releases',
    },
    windows: {
      manual: 'Download a release zip (CPU, CUDA, or Vulkan) from https://github.com/ggml-org/llama.cpp/releases - binaries live under b-prefixed tags.',
    },
  },
  'jan': {
    macos: { cmd: 'brew install --cask jan', requires: ['brew'] },
    linux: { manual: 'Download the .deb or .AppImage for your distro from https://jan.ai' },
    windows: { cmd: 'winget install --id Jan.Jan -e', requires: ['winget'] },
  },
  'gpt4all': crossPlatform({
    manual: 'GPT4All reached end-of-life in early 2026. Its installers still work (https://gpt4all.io) but Ollama or LM Studio are better picks today.',
  }),
  'localai': crossPlatform({
    cmd: 'docker run -d -p 8080:8080 --name local-ai localai/localai:latest',
    requires: ['docker'],
    after: ['LocalAI API/UI will be available at http://localhost:8080'],
  }),
  'open-webui': crossPlatform({
    cmd: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
    requires: ['docker'],
    after: [
      'Open WebUI will be available at http://localhost:3000',
      'On Docker Desktop (Win/macOS) you can drop the --add-host flag if you prefer.',
    ],
  }),
  'koboldcpp': {
    macos: {
      cmd: 'curl -L -o koboldcpp https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-mac-arm64 && chmod +x koboldcpp && echo "Run it with ./koboldcpp"',
      warning: 'Official macOS build is Apple Silicon only.',
    },
    linux: {
      cmd: 'curl -L -o koboldcpp https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp-linux-x64 && chmod +x koboldcpp && echo "Run it with ./koboldcpp"',
    },
    windows: {
      cmd: "Invoke-WebRequest -Uri 'https://github.com/LostRuins/koboldcpp/releases/latest/download/koboldcpp.exe' -OutFile koboldcpp.exe",
      after: ['Run it with .\\koboldcpp.exe'],
    },
  },
  'vllm': {
    macos: { manual: 'vLLM does not support macOS. Use Linux, or WSL2 on Windows.' },
    linux: {
      cmd: 'pip install vllm',
      requires: ['python', 'pip'],
      warning: 'Requires an NVIDIA GPU (compute capability 7.5+) and Python 3.10-3.13.',
    },
    windows: { manual: 'vLLM requires Linux. Install WSL2, then inside WSL run: pip install vllm' },
  },
}

const modelPullTags: Record<string, string> = {
  'llama': 'llama3.2',
  'qwen': 'qwen2.5-coder:7b',
  'mistral': 'mistral',
  'gemma': 'gemma3:4b',
  'deepseek': 'deepseek-r1:8b',
  'phi': 'phi4:14b',
}

const providerEnv: Record<string, { env: string; url: string }> = {
  'openai': { env: 'OPENAI_API_KEY', url: 'https://platform.openai.com/api-keys' },
  'anthropic': { env: 'ANTHROPIC_API_KEY', url: 'https://console.anthropic.com/settings/keys' },
  'google-gemini': { env: 'GEMINI_API_KEY', url: 'https://aistudio.google.com/app/apikey' },
  'deepseek': { env: 'DEEPSEEK_API_KEY', url: 'https://platform.deepseek.com/api_keys' },
  'mistral': { env: 'MISTRAL_API_KEY', url: 'https://console.mistral.ai/api-keys' },
  'groq': { env: 'GROQ_API_KEY', url: 'https://console.groq.com/keys' },
  'openrouter': { env: 'OPENROUTER_API_KEY', url: 'https://openrouter.ai/settings/keys' },
  'together-ai': { env: 'TOGETHER_API_KEY', url: 'https://api.together.ai/settings/projects/~current/api-keys' },
  'fireworks-ai': { env: 'FIREWORKS_API_KEY', url: 'https://app.fireworks.ai/settings/users/api-keys' },
}

const bashHints: Record<string, string> = {
  node: 'install Node.js from https://nodejs.org',
  npm: 'npm ships with Node.js (https://nodejs.org)',
  git: 'install git from https://git-scm.com',
  docker: 'install Docker Engine or Docker Desktop for your platform',
  python: 'install Python 3 from https://python.org',
  pip: 'pip ships with Python 3 (https://python.org)',
  uv: 'install uv first: curl -LsSf https://astral.sh/uv/install.sh | sh',
  code: "install VS Code, then enable the 'code' command in PATH",
  winget: 'winget ships with modern Windows via App Installer',
}

const psHints: Record<string, string> = {
  ...bashHints,
  code: 'install VS Code and make sure code.exe is on PATH',
}

function resolveUnixFolder(folder: string): string {
  const normalized = (folder.trim() || '~/ai-stack').replace(/\\/g, '/')
  if (normalized === '~') return '$HOME'
  if (normalized.startsWith('~/')) return '$HOME/' + normalized.slice(2)
  return normalized
}

function resolveWindowsFolder(folder: string): string {
  const normalized = (folder.trim() || '~\\ai-stack').replace(/\//g, '\\')
  if (normalized === '~') return '$HOME'
  if (normalized.startsWith('~\\')) return '$HOME\\' + normalized.slice(2)
  return normalized
}

interface PlannedStep {
  label: string
  entry: InstallCommand
}

function planSteps(stack: StackSelection, os: TargetOs): PlannedStep[] {
  const steps: PlannedStep[] = []

  const harnessEntry = stack.harness ? harnessInstalls[stack.harness.id]?.[os] : undefined
  if (harnessEntry) {
    steps.push({ label: `Install harness: ${stack.harness?.name}`, entry: harnessEntry })
  }

  const runtimeEntry = stack.runtime ? runtimeInstalls[stack.runtime.id]?.[os] : undefined
  if (runtimeEntry) {
    steps.push({ label: `Install runtime: ${stack.runtime?.name}`, entry: runtimeEntry })
  }

  if (stack.localModel) {
    const tag = modelPullTags[stack.localModel.id]
    const isOllama = stack.runtime?.id === 'ollama'
    steps.push({
      label: `Get model: ${stack.localModel.name}`,
      entry:
        isOllama && tag
          ? { cmd: `ollama pull ${tag}` }
          : {
              manual: stack.runtime
                ? `Download ${stack.localModel.name} weights matching your hardware, then load them in ${stack.runtime.name}.`
                : `Download ${stack.localModel.name} weights matching your hardware.`,
            },
    })
  }

  return steps
}

function collectRequires(steps: PlannedStep[]): string[] {
  const out = new Set<string>()
  for (const step of steps) {
    for (const req of step.entry.requires ?? []) out.add(req)
  }
  return Array.from(out)
}

const bashEchoLines = (lines: string[], prefix: string): string[] =>
  lines.flatMap((line) => line.split('\n').map((part) => `echo "${prefix}${part}"`))

function generateBash(stack: StackSelection, os: TargetOs, dir: string): string {
  const osLabel = os === 'linux' ? 'Linux' : 'macOS'
  const steps = planSteps(stack, os)
  const requires = collectRequires(steps)

  const L: string[] = []
  L.push('#!/usr/bin/env bash')
  L.push('# ============================================================')
  L.push('#  LLWho? - AI Stack Installer')
  L.push(`#  Target OS : ${osLabel}`)
  L.push(`#  Harness   : ${stack.harness?.name ?? 'none'}`)
  L.push(`#  Source    : ${stack.provider ? `${stack.provider.name} (cloud API)` : stack.runtime ? `${stack.runtime.name} (local)` : 'none'}`)
  L.push(`#  Model     : ${stack.model ?? stack.localModel?.name ?? 'none'}`)
  L.push('# ============================================================')
  L.push('')
  L.push('set -euo pipefail')
  L.push('')
  L.push(`STACK_DIR="${dir}"`)
  L.push('mkdir -p "$STACK_DIR"')
  L.push('cd "$STACK_DIR"')
  L.push('echo "==> Working directory: $(pwd)"')
  L.push('export PATH="$HOME/.local/bin:$HOME/bin:/usr/local/bin:$PATH"')
  L.push('')
  L.push('need() {')
  L.push('  if ! command -v "$1" >/dev/null 2>&1; then')
  L.push('    echo "" >&2')
  L.push(`    echo "ERROR: '$1' is required but was not found. $2" >&2`)
  L.push('    exit 1')
  L.push('  fi')
  L.push('}')
  L.push('')

  if (requires.length > 0) {
    L.push('echo "==> Checking prerequisites"')
    for (const req of requires) {
      const bin = req === 'python' ? 'python3' : req === 'pip' ? 'pip3' : req
      L.push(`need "${bin}" "${bashHints[req] ?? ''}"`)
    }
    L.push('')
  }

  const total = steps.length + (stack.provider ? 1 : 0)

  for (const [i, step] of steps.entries()) {
    const { entry } = step
    L.push('echo ""')
    L.push(`echo "==> [${i + 1}/${total}] ${step.label}"`)
    if (entry.warning) L.push(...bashEchoLines([entry.warning], 'NOTE: '))
    if (entry.cmd) L.push(entry.cmd)
    if (entry.manual) L.push(...bashEchoLines(entry.manual.split('\n'), ''))
    if (entry.after) L.push(...bashEchoLines(entry.after, ''))
  }

  if (stack.provider) {
    const known = providerEnv[stack.provider.id]
    const envName = known?.env ?? stack.provider.name.toUpperCase().replace(/[^A-Z0-9]/g, '_') + '_API_KEY'
    const keyUrl = known?.url ?? stack.provider.apiKeyUrl
    L.push('echo ""')
    L.push(`echo "==> [${total}/${total}] Configure ${envName}"`)
    L.push(`echo "    Get a key at: ${keyUrl}"`)
    L.push('printf "    Paste key now (Enter to skip): "')
    L.push('read -r API_KEY || true')
    L.push('if [ -n "${API_KEY:-}" ]; then')
    L.push('  API_KEY="${API_KEY//\\"/}"')
    L.push('  RC="${ZSH_VERSION:+$HOME/.zshrc}"')
    L.push('  RC="${RC:-$HOME/.bashrc}"')
    L.push(`  LINE="export ${envName}=\\"\${API_KEY}\\""`)
    L.push('  grep -qF -- "$LINE" "$RC" 2>/dev/null || printf "\\n%s\\n" "$LINE" >> "$RC"')
    L.push(`  export ${envName}="$API_KEY"`)
    L.push('  echo "    Saved to $RC (active in new terminals) and exported for this session."')
    L.push('else')
    L.push(`  echo "    Skipped. Remember to set ${envName} before first use."`)
    L.push('fi')
  }

  L.push('')
  L.push('echo "============================================"')
  L.push('echo "  AI stack installation complete!"')
  L.push('echo "  Files and tools were placed under: $STACK_DIR"')
  L.push('echo "============================================"')

  return L.join('\n')
}

function generatePowerShell(stack: StackSelection, dir: string): string {
  const steps = planSteps(stack, 'windows')
  const requires = collectRequires(steps)

  const L: string[] = []
  L.push('# ============================================================')
  L.push('#  LLWho? - AI Stack Installer (Windows)')
  L.push(`#  Harness : ${stack.harness?.name ?? 'none'}`)
  L.push(`#  Source  : ${stack.provider ? `${stack.provider.name} (cloud API)` : stack.runtime ? `${stack.runtime.name} (local)` : 'none'}`)
  L.push(`#  Model   : ${stack.model ?? stack.localModel?.name ?? 'none'}`)
  L.push('#  Run with: powershell -ExecutionPolicy Bypass -File .\\setup-ai-stack.ps1')
  L.push('# ============================================================')
  L.push('')
  L.push("$ErrorActionPreference = 'Stop'")
  L.push('')
  L.push(`$StackDir = "${dir}"`)
  L.push('New-Item -ItemType Directory -Force -Path $StackDir | Out-Null')
  L.push('Set-Location -LiteralPath $StackDir')
  L.push('Write-Host "==> Working directory: $StackDir"')
  L.push('')
  L.push('function Need([string]$Bin, [string]$Hint) {')
  L.push('  if (-not (Get-Command $Bin -ErrorAction SilentlyContinue)) {')
  L.push('    Write-Host ""')
  L.push('    Write-Host ("ERROR: \'{0}\' is required but was not found. {1}" -f $Bin, $Hint) -ForegroundColor Red')
  L.push('    exit 1')
  L.push('  }')
  L.push('}')
  L.push('')

  if (requires.length > 0) {
    L.push('Write-Host "==> Checking prerequisites"')
    for (const req of requires) {
      L.push(`Need '${req}' '${psHints[req] ?? ''}'`)
    }
    L.push('')
  }

  const total = steps.length + (stack.provider ? 1 : 0)

  for (const [i, step] of steps.entries()) {
    const { entry } = step
    L.push('Write-Host ""')
    L.push(`Write-Host "==> [${i + 1}/${total}] ${step.label}"`)
    if (entry.warning) {
      for (const part of entry.warning.split('\n')) {
        L.push(`Write-Host "NOTE: ${part}" -ForegroundColor Yellow`)
      }
    }
    if (entry.cmd) L.push(entry.cmd)
    if (entry.manual) {
      for (const part of entry.manual.split('\n')) L.push(`Write-Host "${part}"`)
    }
    if (entry.after) {
      for (const part of entry.after) L.push(`Write-Host "${part}"`)
    }
  }

  if (stack.provider) {
    const known = providerEnv[stack.provider.id]
    const envName = known?.env ?? stack.provider.name.toUpperCase().replace(/[^A-Z0-9]/g, '_') + '_API_KEY'
    const keyUrl = known?.url ?? stack.provider.apiKeyUrl
    L.push('Write-Host ""')
    L.push(`Write-Host "==> [${total}/${total}] Configure ${envName}"`)
    L.push(`Write-Host "    Get a key at: ${keyUrl}"`)
    L.push('$key = Read-Host "    Paste key now (Enter to skip)"')
    L.push('if (-not [string]::IsNullOrWhiteSpace($key)) {')
    L.push("  $key = $key.Replace('\"', '')")
    L.push(`  setx ${envName} "$key" | Out-Null`)
    L.push(`  $env:${envName} = $key`)
    L.push('  Write-Host "    Saved to your user environment (active in new terminals)."')
    L.push('} else {')
    L.push(`  Write-Host "    Skipped. Remember to set ${envName} before first use."`)
    L.push('}')
  }

  L.push('')
  L.push('Write-Host "============================================"')
  L.push('Write-Host "  AI stack installation complete!"')
  L.push('Write-Host "  Files and tools were placed under:"')
  L.push('Write-Host "  $StackDir"')
  L.push('Write-Host "============================================"')

  return L.join('\n')
}

export function generateInstallScript(stack: StackSelection, os: TargetOs, folder: string): string {
  if (os === 'windows') {
    return generatePowerShell(stack, resolveWindowsFolder(folder))
  }
  return generateBash(stack, os, resolveUnixFolder(folder))
}

export function scriptFilename(os: TargetOs): string {
  return os === 'windows' ? 'setup-ai-stack.ps1' : 'setup-ai-stack.sh'
}

export function detectOs(): TargetOs {
  if (typeof navigator === 'undefined') return 'windows'
  if (/Win/i.test(navigator.userAgent)) return 'windows'
  if (/Mac/i.test(navigator.userAgent)) return 'macos'
  return 'linux'
}
