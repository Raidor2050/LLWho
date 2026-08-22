# AI Ecosystem Research — Agent 1

## 1. Claude Code (Anthropic)
- **What it is:** Anthropic's agentic CLI coding tool that reads entire codebases, edits files, runs commands, and manages git workflows from the terminal.
- **Who it is for:** Professional developers, technical leads, and teams doing large refactors, debugging, and multi-file features.
- **Supported models:** Claude Opus 4, Claude Sonnet 4, Claude Haiku (Claude family only)
- **Providers:** Anthropic API, Claude Pro/Max/Team/Enterprise, Amazon Bedrock, Google Vertex AI
- **Local model support:** No
- **API support:** Yes
- **Installation:** `npm install -g @anthropic-ai/claude-code` or via VS Code/JetBrains marketplace
- **OS:** macOS, Windows, Linux, Desktop app, VS Code, JetBrains
- **Open-source:** No — proprietary
- **License:** Proprietary
- **GitHub:** https://github.com/anthropics/claude-code
- **Website:** https://code.claude.com
- **Docs:** https://docs.anthropic.com/en/docs/claude-code
- **Strengths:** Deep 200K–1M token context, strong agentic multi-file editing, terminal-native, MCP ecosystem, subagent/orchestration
- **Weaknesses:** Locked to Anthropic models, Opus requires $200/mo Max plan, CLI-only
- **Best for:** Large refactors, debugging sessions, multi-file feature development

## 2. Codex CLI (OpenAI)
- **What it is:** OpenAI's open-source, terminal-native coding agent that runs in your terminal, edits files, runs commands, and completes multi-step tasks in a sandboxed environment.
- **Who it is for:** Terminal-first developers wanting open-source agentic coding, especially ChatGPT subscribers.
- **Supported models:** GPT-5.4, GPT-5.4 Mini, GPT-5.3-Codex, GPT-5.2 Codex, GPT-5.2, GPT-4.1
- **Providers:** OpenAI API, ChatGPT subscription (Plus/Pro/Team)
- **Local model support:** No
- **API support:** Yes
- **Installation:** `curl -fsSL https://chatgpt.com/codex/install.sh | sh`
- **OS:** macOS, Linux, Windows (via WSL2), IDE extension, desktop app
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/openai/codex (~90K stars)
- **Website:** https://developers.openai.com/codex
- **Strengths:** Open-source, sandboxed execution, Symphony multi-agent, Rust-based, very active
- **Weaknesses:** Locked to OpenAI models, no local support, sandboxing limits some workflows
- **Best for:** Autonomous task-scoped operations, CI/CD integration, test automation

## 3. OpenCode
- **What it is:** The most-starred open-source terminal AI coding agent (~170K+ GitHub stars), supporting 75+ LLM providers with a TUI, desktop app, web client, and plugin system.
- **Who it is for:** Developers wanting model-agnostic, vendor-lock-in-free terminal coding.
- **Supported models:** 75+ providers including Claude, GPT-5, Gemini 2.5 Pro, DeepSeek, Qwen3, xAI, any OpenAI-compatible endpoint
- **Providers:** OpenAI, Anthropic, Google, Groq, DeepSeek, Ollama, LM Studio, AWS Bedrock, Azure OpenAI, 70+ more
- **Local model support:** Yes — Ollama, LM Studio, llama.cpp, any OpenAI-compatible
- **API support:** Yes (all major providers)
- **Installation:** `curl -fsSL https://opencode.ai/install | bash` or `npm install -g opencode-ai`
- **OS:** macOS, Linux, Windows, Desktop app, Web client
- **Open-source:** Yes
- **License:** MIT
- **GitHub:** https://github.com/anomalyco/opencode (~172K stars)
- **Website:** https://opencode.ai
- **Strengths:** Most-starred, 75+ providers, local model support, LSP integration, multi-session parallel agents
- **Weaknesses:** Early development notice, terminal-first, requires manual config
- **Best for:** Model-agnostic terminal workflows, local LLM development, multi-provider experimentation

## 4. Cursor
- **What it is:** AI-first code editor (VS Code fork) with deep AI integration, Composer for multi-file editing, and agent capabilities.
- **Who it is for:** Developers wanting AI at the center of their coding workflow with polished IDE experience.
- **Supported models:** GPT-4.1, GPT-5.2, Claude Sonnet 4.6, Gemini 3 Pro, Grok Code
- **Providers:** OpenAI, Anthropic, Google, xAI
- **Local model support:** No
- **API support:** Limited (models managed through Cursor's infrastructure; some BYOK)
- **Installation:** Download from cursor.com
- **OS:** macOS, Windows, Linux
- **Open-source:** No — proprietary
- **License:** Proprietary (freemium)
- **GitHub:** N/A
- **Website:** https://cursor.com
- **Download:** https://cursor.com/download
- **Strengths:** Best-in-class Composer, polished AI IDE, multi-model, tab completion predicting edits
- **Weaknesses:** $20/mo Pro, not open source, Electron overhead
- **Best for:** Daily AI-centric development, rapid prototyping, multi-file refactoring

## 5. Windsurf (Codeium / Cognition)
- **What it is:** AI-native IDE (VS Code fork) by Codeium featuring Cascade agentic system, now owned by Cognition (Devin).
- **Who it is for:** Developers wanting agentic coding with free tier, migrating from VS Code.
- **Supported models:** SWE-1.6 (proprietary), Claude, Gemini, Codeium's models
- **Providers:** Codeium's infrastructure (no BYOK)
- **Local model support:** No
- **API support:** Managed through Codeium/Cognition
- **Installation:** Download from windsurf.com
- **OS:** macOS, Windows, Linux
- **Open-source:** No — proprietary
- **License:** Proprietary (freemium)
- **Website:** https://windsurf.com
- **Download:** https://codeium.com/windsurf
- **Strengths:** Cascade agentic system, Devin integration, strong free tier, VS Code extension compatibility
- **Weaknesses:** $20/mo Pro, no BYOK, Cognition acquisition uncertainty
- **Best for:** Agentic coding with minimal setup, VS Code migrants

## 6. Cline
- **What it is:** Open-source VS Code extension acting as autonomous coding agent with human-in-the-loop approval.
- **Who it is for:** VS Code users wanting autonomous coding without switching editors, privacy-conscious developers.
- **Supported models:** Any via API — Claude, GPT, Gemini, DeepSeek, local via Ollama
- **Providers:** Anthropic, OpenAI, Google, OpenRouter, Ollama, LM Studio, any OpenAI-compatible
- **Local model support:** Yes
- **API support:** Yes (BYOK)
- **Installation:** VS Code Marketplace (search "Cline")
- **OS:** macOS, Windows, Linux (VS Code); CLI also available
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/cline/cline (~63K stars)
- **Website:** https://cline.bot
- **Strengths:** Human-in-the-loop, MCP Marketplace, works inside VS Code, privacy-first, CLI and Kanban board
- **Weaknesses:** VS Code only, no native inline completions, API costs can spike
- **Best for:** Autonomous multi-file tasks, privacy-sensitive codebases

## 7. Roo Code
- **What it is:** Open-source VS Code extension with role-specific agent modes (Architect, Code, Debug, Ask), forked from Cline.
- **Who it is for:** Power users wanting deeply configurable VS Code AI with specialized modes.
- **Supported models:** Any via API — Claude, GPT, Gemini, DeepSeek, local via Ollama
- **Providers:** OpenAI, Anthropic, Google, OpenRouter, Ollama, LM Studio
- **Local model support:** Yes
- **API support:** Yes (BYOK, also Roo Code Router)
- **Installation:** VS Code Marketplace (search "Roo Code")
- **OS:** macOS, Windows, Linux (VS Code only)
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/RooCodeInc/Roo-Code (~23.7K stars)
- **Website:** https://roocode.com
- **Strengths:** Multi-mode agent system, checkpoint rollback, MCP integration, custom modes, SOC 2 Type 2 compliant
- **Weaknesses:** VS Code only, forked from Cline, smaller community
- **Best for:** Structured multi-phase development, role-based AI modes

## 8. Aider
- **What it is:** Open-source CLI AI pair programmer that edits Git repos directly with automatic commits and repo-map context.
- **Who it is for:** Terminal-native developers comfortable with CLI workflows wanting git-integrated AI coding.
- **Supported models:** Claude Sonnet 4.6, GPT-5, DeepSeek V3.1, Gemini 2.5 Pro, many more
- **Providers:** Anthropic, OpenAI, DeepSeek, Google, OpenRouter, Ollama, any OpenAI-compatible
- **Local model support:** Yes
- **API support:** Yes (BYOK)
- **Installation:** `pip install aider-chat` or `curl -LsSf https://aider.chat/install.sh | sh`
- **OS:** macOS, Linux, Windows (terminal)
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/Aider-AI/aider (~45.9K stars)
- **Website:** https://aider.chat
- **Strengths:** Git-native, repo-map for whole-project context, model-agnostic, public benchmarks, well-documented
- **Weaknesses:** Terminal-only, requires comfort with model selection, can be expensive with frontier models
- **Best for:** Git-heavy workflows, systematic refactoring, model experimentation

## 9. Continue
- **What it is:** Most popular open-source AI coding assistant as VS Code and JetBrains extension, working with any LLM.
- **Who it is for:** Developers wanting free, customizable Copilot alternative that works with any model.
- **Supported models:** Any LLM — Claude, GPT, Gemini, DeepSeek, local via Ollama, 50+ providers
- **Providers:** OpenAI, Anthropic, Google, Ollama, OpenRouter, LM Studio, custom endpoint
- **Local model support:** Yes
- **API support:** Yes (BYOK)
- **Installation:** VS Code Marketplace, JetBrains Marketplace
- **OS:** macOS, Windows, Linux (VS Code and JetBrains)
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/continuedev/continue (~35K stars)
- **Website:** https://continue.dev
- **Strengths:** Works in VS Code and JetBrains, model-agnostic, config-driven, fully offline capable, custom slash commands
- **Weaknesses:** Quality depends on model, fewer pre-built integrations, less polished than Cursor
- **Best for:** Copilot alternative with model flexibility, privacy-first, JetBrains users

## 10. Gemini CLI (Google)
- **What it is:** Google's open-source terminal AI agent bringing Gemini into the developer terminal.
- **Who it is for:** Developers wanting free terminal AI agent backed by Google's models.
- **Supported models:** Gemini 2.5 Pro, Gemini 2.5 Flash (Google only)
- **Providers:** Google API (via Gemini Code Assist), Google Cloud
- **Local model support:** No
- **API support:** Yes (Google API, Gemini Code Assist)
- **Installation:** `npm install -g @google/gemini-cli`
- **OS:** macOS, Linux, Windows (terminal), VS Code, Zed
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/google-gemini/gemini-cli (~105K stars)
- **Website:** https://developers.google.com/gemini-code-assist/docs/gemini-cli
- **Strengths:** Free tier (60 req/min, 1000 req/day), open-source, MCP support, web fetching, large community
- **Weaknesses:** Locked to Google models, no local support, less mature
- **Best for:** Free terminal AI agent, Google ecosystem users, prototyping

## 11. OpenHands
- **What it is:** Open-source autonomous AI software development platform running tasks in Docker containers.
- **Who it is for:** Teams wanting sandboxed autonomous AI development with full environment isolation.
- **Supported models:** Claude, GPT, Gemini, DeepSeek, Ollama, any OpenAI-compatible
- **Providers:** Multiple via configuration
- **Local model support:** Yes (via Ollama)
- **API support:** Yes
- **Installation:** Docker, pip, or cloud deployment
- **OS:** macOS, Linux, Windows (Docker)
- **Open-source:** Yes
- **License:** MIT
- **GitHub:** https://github.com/All-Hands-AI/OpenHands (~50K+ stars)
- **Website:** https://openhands.ai
- **Strengths:** Docker sandboxing, full environment isolation, web UI, multi-model, cloud deployment
- **Weaknesses:** Docker requirement, resource-heavy, complex setup for beginners
- **Best for:** Autonomous development tasks requiring full environment isolation

## 12. Goose
- **What it is:** Open-source AI agent by Block that extends an LLM's capabilities via tool integrations (MCP servers).
- **Who it is for:** Developers wanting an extensible AI agent framework with MCP tool integration.
- **Supported models:** Multiple via providers
- **Providers:** Multiple
- **Local model support:** Configurable
- **API support:** Yes
- **Installation:** Various methods
- **OS:** macOS, Linux, Windows
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/block/goose
- **Website:** https://block.github.io/goose
- **Strengths:** MCP-first design, extensible tool system, backed by Block
- **Weaknesses:** Smaller community, newer project
- **Best for:** Extensible AI agent workflows with MCP tools

## 13. Kilo Code
- **What it is:** Open-source VS Code extension for AI-assisted coding, forked from Cline with additional features.
- **Who it is for:** VS Code users wanting an enhanced Cline-like experience.
- **Supported models:** Any via API
- **Providers:** Multiple (BYOK)
- **Local model support:** Yes
- **API support:** Yes (BYOK)
- **Installation:** VS Code Marketplace
- **OS:** macOS, Windows, Linux (VS Code)
- **Open-source:** Yes
- **License:** Apache 2.0
- **GitHub:** https://github.com/kilocode/kilocode
- **Website:** https://kilocode.ai
- **Strengths:** Enhanced Cline fork, additional features, active development
- **Weaknesses:** VS Code only, fork dependency
- **Best for:** VS Code users wanting enhanced AI coding
