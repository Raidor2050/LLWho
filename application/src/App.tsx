import { useState, useCallback } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { LearnStack } from '@/components/sections/LearnStack'
import { HarnessExplorer } from '@/components/sections/HarnessExplorer'
import { ProviderExplorer } from '@/components/sections/ProviderExplorer'
import { LocalRuntimeExplorer } from '@/components/sections/LocalRuntimeExplorer'
import { ApiEducation } from '@/components/sections/ApiEducation'
import { AgentsSwarm } from '@/components/sections/AgentsSwarm'
import { StackBuilder } from '@/components/sections/StackBuilder'

const sections = [
  'home', 'learn', 'harnesses', 'providers', 'local', 'api', 'agents', 'stack',
] as const

type Section = typeof sections[number]

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home')

  const handleNavigate = useCallback((section: string) => {
    if (sections.includes(section as Section)) {
      setActiveSection(section as Section)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  return (
    <div className="min-h-screen bg-surface-0 text-text-primary">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="pt-14">
        {activeSection === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <LearnStack />
          </>
        )}
        {activeSection === 'learn' && <LearnStack />}
        {activeSection === 'harnesses' && <HarnessExplorer onNavigate={handleNavigate} />}
        {activeSection === 'providers' && (
          <>
            <ApiEducation />
            <ProviderExplorer onNavigate={handleNavigate} />
          </>
        )}
        {activeSection === 'local' && <LocalRuntimeExplorer onNavigate={handleNavigate} />}
        {activeSection === 'api' && <ApiEducation />}
        {activeSection === 'agents' && <AgentsSwarm />}
        {activeSection === 'stack' && <StackBuilder onNavigate={handleNavigate} />}
      </main>

      <Footer />
    </div>
  )
}
