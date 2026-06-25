import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import { CATALOG_ITEMS, findProduct } from '../constants/catalog'
import { ProductOrderModal } from './ProductOrderModal'

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>()
  const product = productId ? findProduct(productId, CATALOG_ITEMS) : undefined
  const [activeImage, setActiveImage] = useState(0)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  useEffect(() => {
    setActiveImage(0)
  }, [productId])

  // Unlock scroll on product page
  useEffect(() => {
    const scrollContainer = document.querySelector('[data-scroll-container]') as HTMLElement
    if (scrollContainer) {
      scrollContainer.style.overflow = 'auto'
    }
    document.body.style.overflow = 'auto'

    return () => {
      if (scrollContainer) {
        scrollContainer.style.overflow = ''
      }
      document.body.style.overflow = ''
    }
  }, [])

  if (!product) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-gaia-black px-6 text-center text-white">
        <p className="font-serif text-3xl">Продукт не найден</p>
        <Link to="/" className="mt-8 font-sans text-sm uppercase tracking-[0.2em] text-white/70 hover:text-white">
          На главную
        </Link>
      </div>
    )
  }

  const images = product.images || [product.imageUrl]

  return (
    <div className="min-h-dvh bg-gaia-white text-gaia-black overflow-y-auto">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gaia-black/10 bg-gaia-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4 md:h-16 md:px-6">
          <Link
            to="/"
            className="flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] text-gaia-black/70 transition-colors hover:text-gaia-black"
          >
            <ArrowLeft size={14} strokeWidth={1} />
            Назад
          </Link>
          <span className="font-serif text-base tracking-[0.15em] md:text-lg">Gaia Design</span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-12 pt-20 md:px-6 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative mb-3 aspect-[4/5] w-full overflow-hidden bg-gaia-gray-100 md:aspect-[16/10]">
            <img
              src={images[activeImage] ?? product.imageUrl}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {images.map((image, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                className={[
                  'h-16 w-12 shrink-0 overflow-hidden border transition-colors md:h-20 md:w-16',
                  index === activeImage ? 'border-gaia-black' : 'border-gaia-gray-300 opacity-70 hover:opacity-100',
                ].join(' ')}
              >
                <img src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          <p className="mb-1 font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-gaia-gray-500">
            {product.category}
          </p>
          <h1 className="font-serif text-2xl font-medium md:text-3xl lg:text-4xl">{product.title}</h1>
          {product.subtitle && (
            <p className="mt-2 font-sans text-sm text-gaia-gray-500 md:text-base">{product.subtitle}</p>
          )}
          <div className="my-4 h-px w-12 bg-gaia-black/20" />
          {product.description && (
            <p className="max-w-xl font-sans text-xs font-light leading-relaxed text-gaia-gray-700 md:text-sm">
              {product.description}
            </p>
          )}

          <div className="mt-8">
            <button
              onClick={() => setIsOrderModalOpen(true)}
              className="border border-gaia-black/80 px-6 py-2 text-[10px] tracking-[0.3em] text-gaia-black uppercase transition-all hover:bg-gaia-black hover:text-gaia-white md:px-8 md:py-3 md:text-[11px]"
            >
              Заказать
            </button>
          </div>
        </motion.div>
      </main>

      <ProductOrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        productName={product.title}
      />
    </div>
  )
}
