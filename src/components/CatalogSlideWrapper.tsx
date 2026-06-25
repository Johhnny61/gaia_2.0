import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useCatalogScrollContainer } from '../context/CatalogScrollContext'

export interface CatalogSlideWrapperProps {
  zIndex: number
  children: React.ReactNode
}

export function CatalogSlideWrapper({
  zIndex,
  children,
}: CatalogSlideWrapperProps) {
  const slideRef = useRef<HTMLElement>(null)
  const scrollContainerRef = useCatalogScrollContainer()

  const { scrollXProgress } = useScroll({
    target: slideRef,
    container: scrollContainerRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollXProgress, [0, 1], [1, 0.9])
  const opacity = useTransform(scrollXProgress, [0, 1], [1, 0.3])

  return (
    <article
      ref={slideRef}
      className="sticky left-0 h-full w-full shrink-0 overflow-hidden"
      style={{ zIndex }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{
          scale,
          opacity,
          willChange: 'transform, opacity',
          transformOrigin: 'left center',
          backfaceVisibility: 'hidden',
        }}
      >
        {children}
      </motion.div>
    </article>
  )
}
