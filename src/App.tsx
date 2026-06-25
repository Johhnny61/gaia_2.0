import { useRef } from 'react'
import { ScrollContainerContext } from './context/ScrollContainerContext'
import { useDiscreteScroll } from './hooks/useDiscreteScroll'
import { SECTION_CONFIG, getSectionZIndex } from './constants/sections'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Catalog } from './components/Catalog'
import { OrderForm } from './components/OrderForm'
import { Process } from './components/Process'
import { Footer } from './components/Footer'

const SECTION_IDS = SECTION_CONFIG.map((s) => s.id)

function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const scrollContentRef = useRef<HTMLDivElement>(null)

  const { scrollToSection } = useDiscreteScroll({
    containerRef: scrollContainerRef,
    contentRef: scrollContentRef,
    sectionIds: SECTION_IDS,
  })

  return (
    <ScrollContainerContext.Provider value={scrollContainerRef}>
      <Header onNavigate={scrollToSection} />

      <main
        ref={scrollContainerRef}
        className="h-dvh w-full overflow-y-auto overflow-x-hidden scrollbar-hide"
      >
        <div ref={scrollContentRef} className="relative w-full">
          <Hero
            id="hero"
            zIndex={getSectionZIndex('hero')}
            onCatalogClick={() => scrollToSection('catalog')}
            onOrderClick={() => scrollToSection('order')}
          />
          <About id="about" zIndex={getSectionZIndex('about')} />
          <Catalog id="catalog" zIndex={getSectionZIndex('catalog')} />
          <OrderForm id="order" zIndex={getSectionZIndex('order')} />
          <Process id="process" zIndex={getSectionZIndex('process')} />
          <Footer
            id="footer"
            zIndex={getSectionZIndex('footer')}
            onNavigate={scrollToSection}
          />
        </div>
      </main>
    </ScrollContainerContext.Provider>
  )
}

export default App
