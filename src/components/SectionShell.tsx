import type { SectionShellProps } from '../types'

export function SectionShell({
  id,
  zIndex,
  image,
  imageAlt,
  overlayClass = 'bg-black/55',
  children,
  className = '',
  dense = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`section-card relative w-full overflow-hidden ${className}`}
      style={{ zIndex }}
    >
      <div className="absolute inset-0">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
        <div className={`absolute inset-0 ${overlayClass}`} />
      </div>

      <div
        className={`relative flex h-full flex-col items-center justify-center overflow-hidden px-3 text-center md:px-10 ${
          dense ? 'py-14 md:py-20' : 'py-20 md:py-24'
        }`}
      >
        <div className="flex w-full max-w-3xl flex-col items-center justify-center overflow-hidden">
          {children}
        </div>
      </div>
    </section>
  )
}
