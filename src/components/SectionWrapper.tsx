import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useScrollContainer } from '../context/ScrollContainerContext'

export interface SectionWrapperProps {
  id: string
  zIndex: number
  className?: string
  children: React.ReactNode
}

export function SectionWrapper({
  id,
  zIndex,
  className = '',
  children,
}: SectionWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useScrollContainer()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    container: scrollContainerRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3])

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section-card sticky top-0 h-dvh w-full overflow-hidden ${className}`}
      style={{ zIndex }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{
          scale,
          opacity,
          willChange: 'transform, opacity',
          transformOrigin: 'top center',
          backfaceVisibility: 'hidden',
        }}
      >
        {children}
      </motion.div>
    </section>
  )
}
