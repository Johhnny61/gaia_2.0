import { useEffect, useState } from 'react'
import type { SectionTheme } from '../types'

interface SectionConfig {
  readonly id: string
  readonly theme: SectionTheme
}

export function useActiveSectionTheme(
  scrollRef: React.RefObject<HTMLElement | null>,
  sections: readonly SectionConfig[],
): SectionTheme {
  const [theme, setTheme] = useState<SectionTheme>('dark')

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const observers: IntersectionObserver[] = []

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (!element) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            setTheme(section.theme)
          }
        },
        { root: container, threshold: [0.45, 0.6] },
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [scrollRef, sections])

  return theme
}
