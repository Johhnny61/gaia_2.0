import { motion } from 'framer-motion'
import { Mail, Phone, Share2 } from 'lucide-react'
import { NAV_ITEMS } from '../constants/navigation'
import { SectionWrapper } from './SectionWrapper'
import type { SectionProps } from '../types'

const FOOTER_IMAGE = '/images/sections/footer.jpg'

interface FooterProps extends SectionProps {
  onNavigate: (sectionId: string) => void
}

export function Footer({ id, zIndex, onNavigate }: FooterProps) {
  return (
    <SectionWrapper id={id} zIndex={zIndex} className="bg-gaia-black text-white">
      {/* Background texture */}
      <div className="absolute inset-0">
        <img
          src={FOOTER_IMAGE}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gaia-black/85" />
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-6 py-24 md:px-12 md:py-16 text-center">
        {/* Logo and description */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <p className="font-serif text-3xl tracking-[0.05em] md:text-4xl text-white">Gaia Design</p>
          <p className="mt-3 max-w-xs mx-auto text-sm leading-relaxed text-white/50">
            Премиальное производство одежды полного цикла. Москва.
          </p>
        </motion.div>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center justify-center gap-6 mb-8" aria-label="Навигация в подвале">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="text-[11px] tracking-[0.25em] text-white/50 uppercase transition-colors hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-8"
        >
          <span className="text-[10px] tracking-[0.45em] text-white/30 uppercase">
            Связаться
          </span>

          <a
            href="tel:+74951234567"
            className="mt-4 block font-serif text-3xl text-white transition-opacity hover:opacity-70 md:text-5xl"
          >
            +7 (495) 123-45-67
          </a>

          <a
            href="mailto:hello@gaiadesign.ru"
            className="mt-2 block text-lg text-white/60 transition-opacity hover:text-white md:text-xl"
          >
            hello@gaiadesign.ru
          </a>

          <div className="mt-6 flex items-center justify-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 transition-colors hover:text-white"
              aria-label="Социальные сети"
            >
              <Share2 size={20} strokeWidth={1} />
            </a>
            <a
              href="mailto:hello@gaiadesign.ru"
              className="text-white/40 transition-colors hover:text-white"
              aria-label="Email"
            >
              <Mail size={20} strokeWidth={1} />
            </a>
            <a
              href="tel:+74951234567"
              className="text-white/40 transition-colors hover:text-white"
              aria-label="Телефон"
            >
              <Phone size={20} strokeWidth={1} />
            </a>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-3 border-t border-white/10 pt-6 sm:flex-row sm:gap-6">
          <p className="text-[10px] tracking-[0.2em] text-white/30">
            © {new Date().getFullYear()} Gaia Design. Все права защищены.
          </p>
          <button
            type="button"
            className="text-[10px] tracking-[0.2em] text-white/30 transition-colors hover:text-white/60"
          >
            Политика конфиденциальности
          </button>
        </div>
      </div>
    </SectionWrapper>
  )
}
