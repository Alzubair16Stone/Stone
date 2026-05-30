import { useCallback, useState } from 'react'
import { AmbientBackground } from './components/layout/AmbientBackground'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { WelcomeOverlay } from './components/layout/WelcomeOverlay'
import { BentoGrid } from './components/sections/BentoGrid'
import { HeroSection } from './components/sections/HeroSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { useSmoothScrollTo } from './hooks/useSmoothScrollTo'
import { site } from './lib/site'

const WELCOME_KEY = 'portfolio-welcome-dismissed'

function App() {
  const { welcome_overlay, hero_section, bento_grid_sections, projects } =
    site.content_structure

  const [welcomeOpen, setWelcomeOpen] = useState(
    () => typeof sessionStorage !== 'undefined' && !sessionStorage.getItem(WELCOME_KEY),
  )

  const smoothScrollTo = useSmoothScrollTo()

  const dismissWelcome = useCallback(() => {
    try {
      sessionStorage.setItem(WELCOME_KEY, '1')
    } catch {
      /* ignore */
    }
    setWelcomeOpen(false)
  }, [])

  const afterWelcomeExit = useCallback(() => {
    const headerOffset = 80
    const hero = document.getElementById('top')
    const firstBento = document.getElementById('about')
    const target = firstBento ?? hero
    if (!target) return
    const y = target.getBoundingClientRect().top + window.scrollY - headerOffset
    smoothScrollTo(Math.max(0, y), 1000)
  }, [smoothScrollTo])

  return (
    <>
      {welcome_overlay ? (
        <WelcomeOverlay
          copy={welcome_overlay}
          open={welcomeOpen}
          onClose={dismissWelcome}
          onExitComplete={afterWelcomeExit}
        />
      ) : null}
      <AmbientBackground />
      <SiteHeader />
      <main id="main">
        <HeroSection
          headline={hero_section.headline}
          subheadline={hero_section.subheadline}
          ctaPrimary={hero_section.cta_primary}
          ctaSecondary={hero_section.cta_secondary}
          contactEmail={hero_section.contact_email}
        />
        <BentoGrid sections={bento_grid_sections} />
        <ProjectsSection projects={projects} />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
