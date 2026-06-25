import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CATALOG_ITEMS } from '../constants/catalog'
import { CatalogScrollContext } from '../context/CatalogScrollContext'
import { useDiscreteHorizontalScroll } from '../hooks/useDiscreteHorizontalScroll'
import { CatalogSlide } from './CatalogSlide'
import { SectionWrapper } from './SectionWrapper'
import type { SectionProps } from '../types'

export function Catalog({ id, zIndex }: SectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const { activeIndex } = useDiscreteHorizontalScroll({
    containerRef,
    contentRef,
    slideCount: CATALOG_ITEMS.length,
  })

  return (
    <SectionWrapper id={id} zIndex={zIndex} className="bg-gaia-black">
      {/* Section label */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-20 px-8 md:px-12">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] tracking-[0.45em] text-white/40 uppercase"
        >
          Каталог
        </motion.span>
      </div>

      <CatalogScrollContext.Provider value={containerRef}>
        <div
          ref={containerRef}
          data-catalog-scroll
          className="h-full w-full overflow-x-auto overflow-y-hidden scrollbar-hide"
        >
          <div ref={contentRef} className="flex h-full">
            {CATALOG_ITEMS.map((item, index) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group relative h-full w-full shrink-0 snap-center snap-always"
                draggable={false}
              >
                <CatalogSlide
                  item={item}
                  index={index}
                  showSwipeHint={index === 0 && activeIndex === 0}
                />
                <span className="absolute inset-x-0 bottom-24 text-center font-sans text-[10px] uppercase tracking-[0.25em] text-white/0 transition-all duration-500 group-hover:text-white/70 md:bottom-28">
                  Открыть продукт
                </span>
              </Link>
            ))}
          </div>
        </div>
      </CatalogScrollContext.Provider>
    </SectionWrapper>
  )
}
