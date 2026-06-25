export const SECTION_CONFIG = [
  { id: 'hero', zIndex: 10 },
  { id: 'about', zIndex: 20 },
  { id: 'catalog', zIndex: 30 },
  { id: 'order', zIndex: 40 },
  { id: 'process', zIndex: 50 },
  { id: 'footer', zIndex: 60 },
] as const

export const SECTION_IDS = SECTION_CONFIG.map((s) => s.id)

export function getSectionZIndex(id: string): number {
  return SECTION_CONFIG.find((s) => s.id === id)?.zIndex ?? 10
}
