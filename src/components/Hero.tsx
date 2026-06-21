import { motion } from 'framer-motion'
import { content } from '../lib/content'
import { SectionShell } from './SectionShell'
import type { HeroProps } from '../types'

export function Hero({ id, zIndex, onCatalogClick, onOrderClick }: HeroProps) {
  const { site, hero } = content

  return (
    <SectionShell
      id={id}
      zIndex={zIndex}
      image={hero.image}
      imageAlt={hero.imageAlt}
      overlayClass="bg-black/55"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-4 text-[10px] tracking-[0.5em] text-white/60 uppercase md:text-xs"
      >
        {site.since}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="font-serif text-5xl font-normal tracking-[0.08em] text-white md:text-7xl lg:text-8xl"
      >
        {site.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-4 max-w-md text-sm tracking-[0.2em] text-white/70 uppercase md:text-base"
      >
        {site.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65 }}
        className="mt-12 flex flex-col gap-4 sm:flex-row sm:gap-6"
      >
        <button
          type="button"
          onClick={onCatalogClick}
          className="min-w-[160px] border border-white/80 px-8 py-3 text-[11px] tracking-[0.3em] text-white uppercase transition-all hover:bg-white hover:text-gaia-black"
        >
          {hero.primaryCta}
        </button>
        <button
          type="button"
          onClick={onOrderClick}
          className="min-w-[160px] border border-white/40 px-8 py-3 text-[11px] tracking-[0.3em] text-white/80 uppercase transition-all hover:border-white hover:text-white"
        >
          {hero.secondaryCta}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[9px] tracking-[0.4em] text-white/40 uppercase">
          {site.scrollHint}
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="h-8 w-px bg-white/30"
        />
      </motion.div>
    </SectionShell>
  )
}
