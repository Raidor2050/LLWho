import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/icons/GitHubIcon'

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="font-display font-bold text-lg text-text-primary">
              LL<span className="text-accent">Who</span>?
            </span>
            <p className="mt-2 text-sm text-text-secondary font-body max-w-xs">
              An interactive educational laboratory for understanding how modern AI development stacks work.
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-sm text-text-primary mb-3">Learn</h3>
            <ul className="space-y-2 text-sm text-text-secondary font-body">
              <li><span className="hover:text-text-primary transition-colors cursor-pointer">What is a Harness?</span></li>
              <li><span className="hover:text-text-primary transition-colors cursor-pointer">API vs Local</span></li>
              <li><span className="hover:text-text-primary transition-colors cursor-pointer">Understanding Providers</span></li>
              <li><span className="hover:text-text-primary transition-colors cursor-pointer">Agents & Swarms</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-sm text-text-primary mb-3">Project</h3>
            <div className="flex flex-col gap-2">
              <a
                href="https://github.com/Raidor2050/LLWho"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors font-body"
              >
                <GitHubIcon size={14} />
                GitHub
                <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border-subtle text-center">
          <p className="text-xs text-text-muted font-body">
            Educational project. Data sourced from official documentation. Not affiliated with any AI provider.
          </p>
        </div>
      </div>
    </footer>
  )
}
