import type { SectionWrapperProps } from '../types'

/**
 * Обёртка создаёт высоту скролла (100dvh) + snap-point.
 * Sticky-секция внутри с z-index — Card Stacking Effect.
 */
export function SectionWrapper({ children }: SectionWrapperProps) {
  return (
    <div className="section-snap-point relative h-dvh w-full shrink-0">
      {children}
    </div>
  )
}
