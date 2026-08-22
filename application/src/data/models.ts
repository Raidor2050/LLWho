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

export const modelFamilies: ModelFamily[] = [
  {
    id: 'llama',
    name: 'Llama',
    creator: 'Meta',
    latestVersion: '4',
    sizes: ['1B', '3B', '8B', '13B', '33B', '65B', '70B', '400B+'],
    license: 'Llama License (Apache 2.0 for Llama 3.1+)',
    openWeight: true,
    strengths: [
      'Massive range of model sizes from 1B to 400B+',
      'Extensive fine-tune and distill ecosystem',
      'Strong general reasoning and instruction following',
      'Llama 3.1 405B competitive with frontier closed models',
      'Permissive licensing for commercial use',
    ],
    bestFor: 'General-purpose use with the broadest ecosystem of fine-tunes and community tooling',
  },
  {
    id: 'qwen',
    name: 'Qwen',
    creator: 'Alibaba',
    latestVersion: '3',
    sizes: ['0.6B', '1.5B', '3B', '7B', '14B', '32B', '72B', '235B'],
    license: 'Apache 2.0',
    openWeight: true,
    strengths: [
      'Exceptional multilingual support especially for CJK languages',
      'Strong coding and mathematical reasoning',
      'Wide size range from edge-scale 0.6B to 235B MoE',
      'Competitive benchmark performance at each size tier',
      'Permissive Apache 2.0 license',
    ],
    bestFor: 'Multilingual applications and tasks requiring strong code and math capabilities',
  },
  {
    id: 'mistral',
    name: 'Mistral',
    creator: 'Mistral AI',
    latestVersion: 'Large 2',
    sizes: ['7B', '8x7B', '8x22B', 'Large 2 (123B)'],
    license: 'Apache 2.0 (some models under Mistral Research License)',
    openWeight: true,
    strengths: [
      'Efficient architectures like Mixtral 8x7B sparse MoE',
      'Strong performance relative to model size',
      'Sliding window attention for long context',
      'Commercial-friendly licensing on most models',
      'Strong European AI research pedigree',
    ],
    bestFor: 'Efficient inference with MoE architectures and European regulatory compliance',
  },
  {
    id: 'gemma',
    name: 'Gemma',
    creator: 'Google',
    latestVersion: '3',
    sizes: ['1B', '2B', '4B', '7B', '12B', '27B'],
    license: 'Gemma Terms of Use',
    openWeight: true,
    strengths: [
      'Compact models punch above their weight on benchmarks',
      'Strong instruction following at smaller sizes',
      'Integrated with Google Cloud and TPU optimizations',
      'Good performance for on-device and edge deployment',
      'Multilingual support across many languages',
    ],
    bestFor: 'On-device and edge deployment where small model size and quality matter',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    creator: 'DeepSeek',
    latestVersion: 'V3 / R1',
    sizes: ['7B', '16B', '67B', '236B MoE', '671B MoE'],
    license: 'MIT',
    openWeight: true,
    strengths: [
      'Top-tier reasoning and math performance',
      'DeepSeek-R1 excels at chain-of-thought reasoning',
      'Large 671B MoE model competitive with frontier models',
      'Fully permissive MIT license',
      'Strong coding capabilities across multiple languages',
    ],
    bestFor: 'Advanced reasoning, mathematics, and code generation tasks',
  },
  {
    id: 'phi',
    name: 'Phi',
    creator: 'Microsoft',
    latestVersion: '4',
    sizes: ['3.8B', '14B'],
    license: 'MIT',
    openWeight: true,
    strengths: [
      'Remarkable quality for small model sizes',
      'Curated synthetic training data approach',
      'Strong reasoning at 3.8B rivals much larger models',
      'Fully open-source with MIT license',
      'Ideal for resource-constrained environments',
    ],
    bestFor: 'Small-scale deployments where maximum quality per parameter is critical',
  },
]
