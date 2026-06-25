import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { CatalogSlideWrapper } from './CatalogSlideWrapper'
import type { CatalogSlideProps } from '../types'

export function CatalogSlide({ item, index, showSwipeHint }: CatalogSlideProps) {
  return (
    <CatalogSlideWrapper zIndex={index + 1}>
      {/* Fullscreen product image */}
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover"
        loading={index < 2 ? 'eager' : 'lazy'}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

      {/* Swipe instruction — first slide only */}
      {showSwipeHint && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4 px-6"
        >
          <div className="flex items-center gap-3">
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <ChevronRight size={20} strokeWidth={1} className="text-white/60" />
            </motion.span>
            <motion.span
              animate={{ x: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut', delay: 0.1 }}
            >
              <ChevronRight size={28} strokeWidth={1} className="text-white/80" />
            </motion.span>
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
            >
              <ChevronRight size={20} strokeWidth={1} className="text-white/60" />
            </motion.span>
          </div>
          <p className="text-[11px] tracking-[0.35em] text-white/70 uppercase">
            Смахните для просмотра
          </p>
        </motion.div>
      )}

      {/* Product info */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-8 md:p-12">
        <span className="text-[10px] tracking-[0.4em] text-white/50 uppercase">
          {item.category}
        </span>
        <h3 className="mt-2 font-serif text-3xl text-white md:text-4xl">{item.title}</h3>
        <span className="mt-4 inline-block text-[10px] tracking-[0.3em] text-white/40">
          {String(index + 1).padStart(2, '0')} / Collection
        </span>
      </div>
    </CatalogSlideWrapper>
  )
}
