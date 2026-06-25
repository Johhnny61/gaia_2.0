import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_ITEMS, NAV_ITEMS_RIGHT } from '../constants/navigation'
import type { HeaderProps } from '../types'

export function Header({ onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkBackground, setIsDarkBackground] = useState(true)

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId)
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('[data-scroll-container]')
      if (!scrollContainer) return

      const scrollTop = scrollContainer.scrollTop
      const windowHeight = window.innerHeight

      // Determine which section is currently visible
      const heroSection = document.getElementById('hero')
      const aboutSection = document.getElementById('about')
      const catalogSection = document.getElementById('catalog')
      const orderSection = document.getElementById('order')
      const processSection = document.getElementById('process')
      const footerSection = document.getElementById('footer')

      let currentSection = 'hero'

      if (heroSection && scrollTop < heroSection.offsetTop + windowHeight / 2) {
        currentSection = 'hero'
      } else if (aboutSection && scrollTop < aboutSection.offsetTop + windowHeight / 2) {
        currentSection = 'about'
      } else if (catalogSection && scrollTop < catalogSection.offsetTop + windowHeight / 2) {
        currentSection = 'catalog'
      } else if (orderSection && scrollTop < orderSection.offsetTop + windowHeight / 2) {
        currentSection = 'order'
      } else if (processSection && scrollTop < processSection.offsetTop + windowHeight / 2) {
        currentSection = 'process'
      } else if (footerSection) {
        currentSection = 'footer'
      }

      // Hero, Catalog, Footer have dark backgrounds
      // About, Order, Process have light backgrounds
      const darkSections = ['hero', 'catalog', 'footer']
      setIsDarkBackground(darkSections.includes(currentSection))
    }

    const scrollContainer = document.querySelector('[data-scroll-container]')
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll)
      handleScroll() // Initial check
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll)
      }
    }
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-5 md:px-12 md:py-6">
        {/* Left navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Левая навигация">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`text-[11px] tracking-[0.25em] uppercase transition-colors ${
                isDarkBackground ? 'text-white/80 hover:text-white' : 'text-gaia-gray-600 hover:text-gaia-black'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Centered logo - absolute positioning for true center */}
        <button
          type="button"
          onClick={() => handleNavigate('hero')}
          className={`absolute left-1/2 -translate-x-1/2 font-serif text-sm tracking-[0.35em] uppercase transition-opacity hover:opacity-70 md:text-base ${
            isDarkBackground ? 'text-white' : 'text-gaia-black'
          }`}
          aria-label="На главную"
        >
          Gaia Design
        </button>

        {/* Right navigation */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Правая навигация">
          {NAV_ITEMS_RIGHT.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`text-[11px] tracking-[0.25em] uppercase transition-colors ${
                isDarkBackground ? 'text-white/80 hover:text-white' : 'text-gaia-gray-600 hover:text-gaia-black'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile burger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className={isDarkBackground ? 'text-white md:hidden' : 'text-gaia-black md:hidden'}
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} strokeWidth={1} /> : <Menu size={22} strokeWidth={1} />}
        </button>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center bg-gaia-black md:hidden"
          >
            <nav className="flex flex-col items-center gap-8" aria-label="Мобильная навигация">
              {[...NAV_ITEMS, ...NAV_ITEMS_RIGHT].map((item, index) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => handleNavigate(item.id)}
                  className="font-serif text-2xl tracking-[0.2em] text-white uppercase"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
