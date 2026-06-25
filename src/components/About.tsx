import { motion } from 'framer-motion'
import { SectionWrapper } from './SectionWrapper'
import type { SectionProps } from '../types'

const ABOUT_IMAGE = '/images/sections/about.jpg'

export function About({ id, zIndex }: SectionProps) {
  return (
    <SectionWrapper id={id} zIndex={zIndex} className="bg-gaia-white">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={ABOUT_IMAGE}
          alt="Мастера Gaia Design за работой"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Centered content */}
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-[10px] tracking-[0.45em] text-white/60 uppercase"
        >
          О нас
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-3xl leading-tight text-white md:text-4xl lg:text-5xl"
        >
          Искусство
          <br />
          <span className="italic">безупречного</span>
          <br />
          пошива
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 max-w-2xl space-y-4 text-sm leading-relaxed text-white/80 md:text-base"
        >
          <p>
            Gaia Design — швейная фабрика полного цикла, где каждая деталь
            проходит через руки мастеров с многолетним опытом в высокой моде.
          </p>
          <p>
            Мы работаем с премиальными тканями, создаём лекала по вашим
            эскизам и обеспечиваем безупречное качество на каждом этапе —
            от первого образца до финальной партии.
          </p>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 h-px w-16 origin-center bg-white"
        />
      </div>
    </SectionWrapper>
  )
}
