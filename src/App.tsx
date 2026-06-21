import { useCallback, useEffect, useRef } from 'react'
import { content } from './lib/content'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Catalog } from './components/Catalog'
import { OrderForm } from './components/OrderForm'
import { Process } from './components/Process'
import { Footer } from './components/Footer'
import { SectionWrapper } from './components/SectionWrapper'
import { useActiveSectionTheme } from './hooks/useActiveSectionTheme'

function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { sections } = content

  const theme = useActiveSectionTheme(scrollContainerRef, sections)

  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash) {
      requestAnimationFrame(() => scrollToSection(hash))
    }
  }, [scrollToSection])

  const getZIndex = (id: string) =>
    sections.find((s) => s.id === id)?.zIndex ?? 10

  return (
    <>
      <Header onNavigate={scrollToSection} theme={theme} />

      <main
        ref={scrollContainerRef}
        className="scroll-container h-dvh w-full snap-y snap-mandatory overflow-y-auto overflow-x-hidden overscroll-y-contain scrollbar-hide"
      >
        <SectionWrapper>
          <Hero
            id="hero"
            zIndex={getZIndex('hero')}
            onCatalogClick={() => scrollToSection('catalog')}
            onOrderClick={() => scrollToSection('order')}
          />
        </SectionWrapper>

        <SectionWrapper>
          <About id="about" zIndex={getZIndex('about')} />
        </SectionWrapper>

        <SectionWrapper>
          <Catalog id="catalog" zIndex={getZIndex('catalog')} />
        </SectionWrapper>

        <SectionWrapper>
          <OrderForm id="order" zIndex={getZIndex('order')} />
        </SectionWrapper>

        <SectionWrapper>
          <Process id="process" zIndex={getZIndex('process')} />
        </SectionWrapper>

        <SectionWrapper>
          <Footer
            id="footer"
            zIndex={getZIndex('footer')}
            onNavigate={scrollToSection}
          />
        </SectionWrapper>
      </main>
    </>
  )
}

export default App
