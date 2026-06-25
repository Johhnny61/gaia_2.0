export interface NavigationItem {
  id: string
  label: string
}

export interface CatalogItem {
  id: string
  title: string
  category: string
  imageUrl: string
  subtitle?: string
  images?: string[]
  description?: string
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

export interface HeaderProps {
  onNavigate: (sectionId: string) => void
}

export interface HeroProps extends SectionProps {
  onCatalogClick: () => void
  onOrderClick: () => void
}

export interface CatalogSlideProps {
  item: CatalogItem
  index: number
  showSwipeHint: boolean
}

export type ContactMethod = 'whatsapp' | 'telegram' | 'phone'

export interface OrderFormData {
  description: string
  photo: FileList
  name: string
  contactMethod: ContactMethod
  contactDetails: string
}
