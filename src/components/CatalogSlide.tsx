import { content } from '../lib/content'
import type { CatalogSlideProps } from '../types'

export function CatalogSlide({ item, index, total, onSelect }: CatalogSlideProps) {
  return (
    <article className="relative h-full w-full">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="group absolute inset-0 cursor-pointer"
        aria-label={`Открыть ${item.title}`}
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center p-8 text-center md:p-12">
        <span className="text-xs tracking-[0.4em] text-white/50 uppercase">
          {item.category}
        </span>
        <h3 className="mt-2 font-serif text-3xl text-white md:text-4xl">{item.title}</h3>
        <p className="mt-3 max-w-md text-sm text-white/60">{item.description}</p>
        <span className="mt-4 text-[10px] tracking-[0.3em] text-white/40">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="mt-6 text-[10px] tracking-[0.3em] text-white/35 uppercase">
          {content.catalog.swipeHint}
        </span>
      </div>
    </article>
  )
}
