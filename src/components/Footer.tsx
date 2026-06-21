import { motion } from 'framer-motion'
import { Mail, Phone, Share2 } from 'lucide-react'
import { content } from '../lib/content'
import { SectionShell } from './SectionShell'
import type { SectionProps } from '../types'

interface FooterProps extends SectionProps {
  onNavigate: (sectionId: string) => void
}

export function Footer({ id, zIndex, onNavigate }: FooterProps) {
  const { site, contacts, navigation, footer } = content

  return (
    <SectionShell
      id={id}
      zIndex={zIndex}
      image={footer.image}
      imageAlt=""
      overlayClass="bg-black/75"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex w-full max-w-2xl flex-col items-center"
      >
        <p className="font-serif text-2xl tracking-[0.05em] text-white md:text-4xl">
          {site.name}
        </p>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-white/50 md:text-sm">
          {contacts.location}
        </p>

        <nav
          className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2"
          aria-label="Навигация в подвале"
        >
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="text-[10px] tracking-[0.25em] text-white/45 uppercase transition-colors hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-8 w-full border-t border-white/10 pt-8">
          <span className="text-[10px] tracking-[0.45em] text-white/30 uppercase">
            {footer.contactLabel}
          </span>

          <a
            href={`tel:+${contacts.phoneRaw}`}
            className="mt-3 block font-serif text-2xl text-white transition-opacity hover:opacity-70 md:text-4xl lg:text-5xl"
          >
            {contacts.phone}
          </a>

          <a
            href={`mailto:${contacts.email}`}
            className="mt-3 block text-base text-white/55 transition-opacity hover:text-white md:text-lg"
          >
            {contacts.email}
          </a>

          <div className="mt-8 flex items-center justify-center gap-8">
            <a
              href={contacts.socialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 transition-colors hover:text-white"
              aria-label="Социальные сети"
            >
              <Share2 size={20} strokeWidth={1} />
            </a>
            <a
              href={`mailto:${contacts.email}`}
              className="text-white/40 transition-colors hover:text-white"
              aria-label="Email"
            >
              <Mail size={20} strokeWidth={1} />
            </a>
            <a
              href={`tel:+${contacts.phoneRaw}`}
              className="text-white/40 transition-colors hover:text-white"
              aria-label="Телефон"
            >
              <Phone size={20} strokeWidth={1} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-white/10 pt-6">
          <p className="text-[10px] tracking-[0.2em] text-white/30">
            © {new Date().getFullYear()} {footer.copyright}
          </p>
          <button
            type="button"
            className="text-[10px] tracking-[0.2em] text-white/30 transition-colors hover:text-white/60"
          >
            {footer.privacy}
          </button>
        </div>
      </motion.div>
    </SectionShell>
  )
}
