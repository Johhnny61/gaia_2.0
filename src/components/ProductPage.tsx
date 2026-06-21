import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { content } from '../lib/content'
import { buildWhatsAppUrl, getCatalogItemById } from '../types'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [photoIndex, setPhotoIndex] = useState(0)
  const { catalog, contacts } = content
  const item = id ? getCatalogItemById(id, catalog.items) : undefined

  if (!item) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center bg-gaia-black px-6 text-center text-white">
        <p className="font-serif text-2xl">Товар не найден</p>
        <button
          type="button"
          onClick={() => navigate('/#catalog')}
          className="mt-8 border border-white/40 px-8 py-3 text-sm tracking-[0.2em] uppercase"
        >
          {catalog.detailBackLabel}
        </button>
      </div>
    )
  }

  const gallery = item.gallery?.length ? item.gallery : [item.imageUrl]
  const description = item.longDescription || item.description || ''
  const details = item.details ?? []
  const message = `${catalog.orderMessagePrefix} ${item.title} (${item.category}). Мин. заказ: ${item.minOrderQuantity} шт.`
  const whatsappUrl = buildWhatsAppUrl(contacts.whatsapp, message)

  const goPrevPhoto = () => setPhotoIndex((i) => Math.max(0, i - 1))
  const goNextPhoto = () => setPhotoIndex((i) => Math.min(gallery.length - 1, i + 1))

  return (
    <div className="min-h-dvh bg-gaia-black text-white lg:h-dvh lg:overflow-hidden">
      {/* Desktop: один экран — карусель слева, описание справа */}
      <div className="hidden h-dvh lg:grid lg:grid-cols-2">
        {/* Left — photo carousel */}
        <div className="relative h-full bg-gaia-gray-800">
          <button
            type="button"
            onClick={() => navigate('/#catalog')}
            className="absolute top-6 left-6 z-20 flex items-center gap-2 text-xs tracking-[0.25em] text-white/80 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft size={16} strokeWidth={1} />
            {catalog.detailBackLabel}
          </button>

          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={gallery[photoIndex]}
              src={gallery[photoIndex]}
              alt={`${item.title} — фото ${photoIndex + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrevPhoto}
                disabled={photoIndex === 0}
                aria-label="Предыдущее фото"
                className="absolute top-1/2 left-6 z-20 -translate-y-1/2 border border-white/30 p-2.5 text-white transition-all hover:border-white disabled:opacity-20"
              >
                <ChevronLeft size={20} strokeWidth={1} />
              </button>
              <button
                type="button"
                onClick={goNextPhoto}
                disabled={photoIndex === gallery.length - 1}
                aria-label="Следующее фото"
                className="absolute top-1/2 right-6 z-20 -translate-y-1/2 border border-white/30 p-2.5 text-white transition-all hover:border-white disabled:opacity-20"
              >
                <ChevronRight size={20} strokeWidth={1} />
              </button>

              <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center gap-2">
                {gallery.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setPhotoIndex(index)}
                    aria-label={`Фото ${index + 1}`}
                    className={`h-px transition-all ${
                      index === photoIndex ? 'w-8 bg-white' : 'w-4 bg-white/35'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right — description */}
        <div className="flex h-full flex-col justify-center overflow-hidden px-12 xl:px-16">
          <span className="text-xs tracking-[0.35em] text-white/45 uppercase">
            {item.category}
          </span>
          <h1 className="mt-3 font-serif text-4xl leading-tight xl:text-5xl">{item.title}</h1>
          <p className="mt-3 text-xs tracking-[0.2em] text-white/45 uppercase">
            {catalog.minOrderLabel}: {item.minOrderQuantity} шт.
          </p>

          <p className="mt-6 line-clamp-5 text-sm leading-relaxed text-white/80 xl:text-base">
            {description}
          </p>

          {details.length > 0 && (
            <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
              {details.slice(0, 4).map((detail) => (
                <li key={detail} className="text-xs text-white/60 xl:text-sm">
                  — {detail}
                </li>
              ))}
            </ul>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block w-fit border border-white bg-white px-10 py-3.5 text-xs tracking-[0.25em] text-gaia-black uppercase transition-opacity hover:opacity-90"
          >
            {catalog.orderCta}
          </a>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-gaia-black/90 px-6 py-4 backdrop-blur-md">
          <button
            type="button"
            onClick={() => navigate('/#catalog')}
            className="flex items-center gap-2 text-xs tracking-[0.25em] text-white/80 uppercase"
          >
            <ArrowLeft size={16} strokeWidth={1} />
            {catalog.detailBackLabel}
          </button>
        </header>

        <main className="px-4 pt-20 pb-28">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={gallery[photoIndex]}
              alt={item.title}
              className="h-full w-full object-cover"
            />
            {gallery.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
                {gallery.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setPhotoIndex(index)}
                    className={`h-px ${index === photoIndex ? 'w-6 bg-white' : 'w-3 bg-white/35'}`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-8">
            <span className="text-xs tracking-[0.35em] text-white/45 uppercase">{item.category}</span>
            <h1 className="mt-2 font-serif text-3xl">{item.title}</h1>
            <p className="mt-4 text-sm leading-relaxed text-white/80">{description}</p>
          </div>
        </main>

        <div className="fixed inset-x-0 bottom-0 border-t border-white/10 bg-gaia-black/95 px-6 py-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-white py-3.5 text-center text-sm tracking-[0.2em] text-gaia-black uppercase"
          >
            {catalog.orderCta}
          </a>
        </div>
      </div>
    </div>
  )
}
