export type SectionTheme = 'light' | 'dark'

export interface NavigationItem {
  id: string
  label: string
}

export interface CatalogItem {
  id: string
  title: string
  category: string
  imageUrl: string
  gallery: string[]
  description: string
  longDescription: string
  details: string[]
  minOrderQuantity: number
}

export interface ProcessStep {
  id: number
  title: string
  description: string
  icon: 'lightbulb' | 'ruler' | 'scissors' | 'shield-check' | 'truck'
}

export interface SectionProps {
  id: string
  zIndex: number
}

export interface SectionShellProps {
  id: string
  zIndex: number
  image: string
  imageAlt: string
  overlayClass?: string
  children: React.ReactNode
  className?: string
  /** Меньше вертикальных отступов — для секции с формой */
  dense?: boolean
}

export interface SectionWrapperProps {
  children: React.ReactNode
}

export interface HeaderProps {
  onNavigate: (sectionId: string) => void
  theme: SectionTheme
  showNav?: boolean
}

export interface HeroProps extends SectionProps {
  onCatalogClick: () => void
  onOrderClick: () => void
}

export interface CatalogSlideProps {
  item: CatalogItem
  index: number
  total: number
  onSelect: (item: CatalogItem) => void
}

export type ContactMethod = 'whatsapp' | 'telegram' | 'phone'

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function getCatalogItemById(id: string, items: CatalogItem[]): CatalogItem | undefined {
  return items.find((item) => item.id === id)
}
