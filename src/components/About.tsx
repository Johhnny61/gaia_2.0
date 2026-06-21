import { motion } from 'framer-motion'
import { content } from '../lib/content'
import { SectionShell } from './SectionShell'
import type { SectionProps } from '../types'

export function About({ id, zIndex }: SectionProps) {
  const { about } = content

  return (
    <SectionShell
      id={id}
      zIndex={zIndex}
      image={about.image}
      imageAlt={about.imageAlt}
      overlayClass="bg-black/60"
    >
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-[10px] tracking-[0.45em] text-white/50 uppercase"
      >
        {about.label}
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-4 font-serif text-3xl leading-tight text-white md:text-4xl lg:text-5xl"
      >
        {about.titleLines.map((line, index) => (
          <span key={line} className="block">
            {index === about.titleItalicIndex ? (
              <span className="italic">{line}</span>
            ) : (
              line
            )}
          </span>
        ))}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mx-auto mt-4 max-w-xl space-y-3 text-xs leading-relaxed text-white/75 md:text-sm"
      >
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mx-auto mt-10 h-px w-16 origin-center bg-white/40"
      />
    </SectionShell>
  )
}
