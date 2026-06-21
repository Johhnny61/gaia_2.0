import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { content } from '../lib/content'
import { CatalogSlide } from './CatalogSlide'
import type { CatalogItem, SectionProps } from '../types'

export function Catalog({ id, zIndex }: SectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const navigate = useNavigate()
  const { catalog } = content
  const items = catalog.items
  const item = items[activeIndex]

  const goPrev = () => setActiveIndex((i) => Math.max(0, i - 1))
  const goNext = () => setActiveIndex((i) => Math.min(items.length - 1, i + 1))

  const handleSelect = (selected: CatalogItem) => {
    navigate(`/product/${selected.id}`)
  }

  const canGoPrev = activeIndex > 0
  const canGoNext = activeIndex < items.length - 1

  return (
    <section
      id={id}
      className="section-card relative w-full overflow-hidden bg-gaia-black"
      style={{ zIndex }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-24 z-20 flex justify-center">
        <span className="text-xs tracking-[0.45em] text-white/40 uppercase">
          {catalog.label}
        </span>
      </div>

      <button
        type="button"
        onClick={goPrev}
        disabled={!canGoPrev}
        aria-label="Предыдущий товар"
        className="absolute top-1/2 left-4 z-30 -translate-y-1/2 border border-white/30 p-3 text-white transition-all hover:border-white hover:bg-white/10 disabled:pointer-events-none disabled:opacity-20"
      >
        <ChevronLeft size={22} strokeWidth={1} />
      </button>

      <button
        type="button"
        onClick={goNext}
        disabled={!canGoNext}
        aria-label="Следующий товар"
        className="absolute top-1/2 right-4 z-30 -translate-y-1/2 border border-white/30 p-3 text-white transition-all hover:border-white hover:bg-white/10 disabled:pointer-events-none disabled:opacity-20"
      >
        <ChevronRight size={22} strokeWidth={1} />
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <CatalogSlide
            item={item}
            index={activeIndex}
            total={items.length}
            onSelect={handleSelect}
          />
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
