export interface Harness {
  id: string
  name: string
  description: string
  category: 'terminal' | 'ide' | 'extension' | 'platform'
  supportedModels: string[]
  providers: string[]
  localSupport: boolean
  apiSupport: boolean
  openSource: boolean
  license: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  strengths: string[]
  weaknesses: string[]
  bestFor: string[]
  website: string
  github: string
  installation: string
  downloadUrl: string
  icon?: string
}

export interface Provider {
  id: string
  name: string
  description: string
  majorModels: ModelPricing[]
  strengths: string[]
  weaknesses: string[]
  freeTier: string
  apiAvailable: boolean
  apiDocsUrl: string
  apiKeyUrl: string
  website: string
  openWeight: boolean
}

export interface ModelPricing {
  name: string
  inputCost: number
  outputCost: number
  context: string
  bestFor: string
}

export interface Runtime {
  id: string
  name: string
  description: string
  windows: boolean
  macos: boolean
  linux: boolean
  cpuRequirements: string
  ramRequirements: string
  gpuSupport: string
  modelFormats: string[]
  apiSupport: boolean
  apiEndpoint: string
  difficulty: 1 | 2 | 3 | 4 | 5
  pros: string[]
  cons: string[]
  website: string
  github: string
  downloadUrl: string
}

export interface ModelFamily {
  id: string
  name: string
  creator: string
  latestVersion: string
  sizes: string[]
  license: string
  openWeight: true
  strengths: string[]
  bestFor: string
}

export interface StackSelection {
  harness: Harness | null
  provider: Provider | null
  model: string | null
  runtime: Runtime | null
  localModel: ModelFamily | null
}
