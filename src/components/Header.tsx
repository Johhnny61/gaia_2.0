import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { content } from '../lib/content'
import type { HeaderProps } from '../types'

const themeClasses = {
  dark: {
    logo: 'text-white',
    nav: 'text-white/90 hover:text-white',
    burger: 'text-white',
  },
  light: {
    logo: 'text-gaia-black',
    nav: 'text-gaia-black/80 hover:text-gaia-black',
    burger: 'text-gaia-black',
  },
} as const

export function Header({ onNavigate, theme }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const colors = themeClasses[theme]
  const { site, navigation } = content

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId)
    setIsMenuOpen(false)
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] px-6 py-5 md:px-12 md:py-6">
        <div className="relative flex items-center justify-between">
          <nav
            className="pointer-events-auto hidden items-center gap-8 md:flex"
            aria-label="Основная навигация"
          >
            {navigation.slice(0, 3).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`text-xs tracking-[0.2em] uppercase transition-colors md:text-sm ${colors.nav}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => handleNavigate('hero')}
            className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 font-serif text-base tracking-[0.3em] uppercase transition-opacity hover:opacity-70 md:text-xl ${colors.logo}`}
            aria-label="На главную"
          >
            {site.name}
          </button>

          <div className="pointer-events-auto ml-auto flex items-center gap-6">
            <nav className="hidden items-center gap-8 md:flex" aria-label="Дополнительная навигация">
              {navigation.slice(3).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`text-xs tracking-[0.2em] uppercase transition-colors md:text-sm ${colors.nav}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className={`md:hidden ${colors.burger}`}
              aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={26} strokeWidth={1} /> : <Menu size={26} strokeWidth={1} />}
            </button>
          </div>
        </div>
      </header>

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
              {navigation.map((item, index) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => handleNavigate(item.id)}
                  className="font-serif text-3xl tracking-[0.15em] text-white uppercase"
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
