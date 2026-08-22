# Local AI / Open-Weight Research — Agent 3

## PART 1 — LOCAL RUNTIMES

### 1. Ollama
- What it is: Simplified CLI + API server for running LLMs locally. Wraps llama.cpp with model management.
- Windows: Yes | macOS: Yes | Linux: Yes
- CPU: Any modern x86-64; ARM64 supported
- RAM: 8GB min (small models); 16GB+ for 7B+
- GPU: Optional. NVIDIA (CUDA), AMD (ROCm), Apple Metal.
- Model formats: GGUF
- API: OpenAI-compatible at http://localhost:11434
- Download: https://ollama.com/download
- GitHub: https://github.com/ollama/ollama
- Website: https://ollama.com
- Difficulty: 1/5
- Pros: One-command model management, massive model library, GPU auto-detection
- Cons: No built-in GUI, limited customization, GGUF only

### 2. LM Studio
- What it is: Cross-platform desktop app for downloading, running, and serving local LLMs with polished GUI.
- Windows: Yes | macOS: Yes (Apple Silicon M1+) | Linux: Yes
- CPU: AVX2 required (x64); Apple Silicon (M1+)
- RAM: 16GB+ recommended
- GPU: Optional. NVIDIA, AMD, Apple Metal. 4GB+ VRAM recommended.
- Model formats: GGUF, SafeTensors, MLX
- API: OpenAI-compatible at http://localhost:1234
- Download: https://lmstudio.ai/download
- GitHub: https://github.com/lmstudio-ai
- Website: https://lmstudio.ai
- Difficulty: 1/5
- Pros: Beautiful GUI, model browser, multiple backends, parallel inference
- Cons: Closed-source app, some features behind Pro license

### 3. llama.cpp
- What it is: Reference C/C++ LLM inference engine. The foundational engine behind most local runtimes.
- Windows: Yes | macOS: Yes | Linux: Yes
- CPU: Very low requirements — anything with AVX/AVX2/ARM NEON
- RAM: Depends on model size
- GPU: NVIDIA, AMD, Apple Metal, Vulkan
- Model formats: GGUF
- API: OpenAI-compatible server mode
- GitHub: https://github.com/ggerganov/llama.cpp
- Difficulty: 3/5
- Pros: Most efficient CPU inference, widest hardware support, foundational
- Cons: Complex setup, no GUI, requires compilation

### 4. vLLM
- What it is: High-throughput LLM serving engine for production deployments with PagedAttention.
- Windows: Limited | macOS: Limited | Linux: Yes (primary)
- CPU: x86-64
- RAM: Depends on model
- GPU: NVIDIA (primary), AMD (experimental)
- Model formats: SafeTensors, GGUF
- API: OpenAI-compatible
- GitHub: https://github.com/vllm-project/vllm
- Difficulty: 4/5
- Pros: Production-grade, high throughput, PagedAttention, batched inference
- Cons: Linux-focused, GPU-heavy, complex setup

### 5. Jan
- What it is: Offline-first desktop app for running AI models locally with a clean GUI.
- Windows: Yes | macOS: Yes | Linux: Yes
- CPU: Modern x86-64 or Apple Silicon
- RAM: 8GB+ recommended
- GPU: Optional (NVIDIA, Apple Metal)
- Model formats: GGUF
- API: OpenAI-compatible
- Download: https://jan.ai
- GitHub: https://github.com/janhq/jan
- Difficulty: 1/5
- Pros: Clean GUI, offline-first, privacy-focused, easy model management
- Cons: Smaller model library, less mature

### 6. GPT4All
- What it is: Desktop app and local server for running LLMs locally with a focus on privacy and ease of use.
- Windows: Yes | macOS: Yes | Linux: Yes
- CPU: AVX2 required
- RAM: 8GB+ recommended
- GPU: Optional (Vulkan)
- Model formats: GGUF
- API: OpenAI-compatible
- Download: https://gpt4all.io
- GitHub: https://github.com/nomic-ai/gpt4all
- Difficulty: 1/5
- Pros: Very easy to use, privacy-focused, active development
- Cons: Limited model options, less configurable

### 7. LocalAI
- What it is: Free, open-source OpenAI-compatible API for running LLMs, image generation, and more locally.
- Windows: Yes (Docker) | macOS: Yes (Docker) | Linux: Yes
- CPU: x86-64 or ARM64
- RAM: 8GB+ recommended
- GPU: Optional (NVIDIA, AMD)
- Model formats: Multiple (GGUF, SafeTensors, ONNX, etc.)
- API: OpenAI-compatible (drop-in replacement)
- GitHub: https://github.com/mudler/LocalAI
- Difficulty: 3/5
- Pros: Drop-in OpenAI replacement, multi-modal, wide model format support
- Cons: Complex setup, resource-heavy, less beginner-friendly

### 8. Open WebUI
- What it is: Self-hosted web interface for running LLMs (connects to Ollama, OpenAI-compatible APIs).
- Windows: Yes (Docker) | macOS: Yes (Docker) | Linux: Yes
- CPU: Minimal (web frontend)
- RAM: Minimal (front end), backend needs depend on LLM runtime
- GPU: Depends on backend
- Model formats: Depends on backend (Ollama, etc.)
- API: Provides web UI + OpenAI-compatible API
- GitHub: https://github.com/open-webui/open-webui
- Difficulty: 2/5
- Pros: Beautiful ChatGPT-like UI, connects to multiple backends, feature-rich
- Cons: Requires separate runtime (Ollama), Docker recommended

### 9. KoboldCpp
- What it is: All-in-one AI backend combining llama.cpp with a web UI and API server.
- Windows: Yes | macOS: Yes | Linux: Yes
- CPU: Low requirements (AVX optional)
- RAM: Depends on model
- GPU: NVIDIA, AMD, Vulkan, Metal
- Model formats: GGUF
- API: OpenAI-compatible + Kobold API
- GitHub: https://github.com/LostRuins/koboldcpp
- Difficulty: 2/5
- Pros: All-in-one, easy setup, good for creative writing, multiple backends
- Cons: Niche community, less general-purpose

## PART 2 — OPEN-WEIGHT MODEL FAMILIES

### 1. Llama (Meta)
- Creator: Meta
- Latest: Llama 4 family (Scout, Maverick)
- Sizes: 1B to 400B+
- License: Llama Community License (free for commercial use under conditions)
- Open-weight: Yes (weights available, training data/code not)
- Strengths: Widely supported, large community, strong performance
- Best for: General purpose, coding, reasoning

### 2. Qwen (Alibaba)
- Creator: Alibaba Cloud
- Latest: Qwen 3 family
- Sizes: 0.6B to 235B
- License: Apache 2.0 (most models)
- Open-weight: Yes
- Strengths: Multilingual, strong coding, competitive with frontier models
- Best for: Multilingual tasks, coding, reasoning

### 3. Mistral
- Creator: Mistral AI
- Latest: Mistral Large, Mistral Small, Codestral
- Sizes: 7B to 123B
- License: Apache 2.0 (some), Mistral Research License
- Open-weight: Partially (some models open-weight)
- Strengths: Strong European AI, efficient architectures
- Best for: General purpose, code, multilingual

### 4. Gemma (Google)
- Creator: Google DeepMind
- Latest: Gemma 3
- Sizes: 1B to 27B
- License: Gemma Terms of Use (permissive)
- Open-weight: Yes
- Strengths: Strong performance at small sizes, well-documented
- Best for: Edge deployment, mobile, efficient inference

### 5. DeepSeek
- Creator: DeepSeek
- Latest: DeepSeek V3, DeepSeek R1
- Sizes: 7B to 671B (MoE)
- License: MIT (V3), DeepSeek License
- Open-weight: Yes
- Strengths: Extremely strong reasoning, cost-effective API
- Best for: Reasoning, coding, mathematical tasks

### 6. Phi (Microsoft)
- Creator: Microsoft Research
- Latest: Phi-4
- Sizes: 3.8B to 14B
- License: MIT
- Open-weight: Yes
- Strengths: Excellent performance at small sizes, synthetic training data
- Best for: Edge deployment, resource-constrained environments
