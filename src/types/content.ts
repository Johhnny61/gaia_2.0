import type { CatalogItem, ContactMethod, NavigationItem, ProcessStep, SectionTheme } from './index'

export interface SiteContent {
  site: {
    name: string
    title: string
    description: string
    since: string
    tagline: string
    scrollHint: string
  }
  contacts: {
    phone: string
    phoneRaw: string
    email: string
    whatsapp: string
    socialUrl: string
    location: string
  }
  navigation: NavigationItem[]
  sections: { id: string; theme: SectionTheme; zIndex: number }[]
  hero: {
    image: string
    imageAlt: string
    primaryCta: string
    secondaryCta: string
  }
  about: {
    label: string
    image: string
    imageAlt: string
    titleLines: string[]
    titleItalicIndex: number
    paragraphs: string[]
  }
  catalog: {
    label: string
    swipeHint: string
    detailBackLabel: string
    minOrderLabel: string
    orderCta: string
    orderMessagePrefix: string
    items: CatalogItem[]
  }
  order: {
    label: string
    image: string
    imageAlt: string
    title: string
    subtitle: string
    fields: {
      description: { label: string; placeholder: string }
      photo: { label: string; dropzone: string; hint: string }
      name: { label: string; placeholder: string }
      contactMethod: { label: string }
      contactDetails: { label: string; placeholder: string }
    }
    contactOptions: { value: ContactMethod; label: string }[]
    submit: string
    submitting: string
    success: string
    error: string
  }
  process: {
    label: string
    image: string
    imageAlt: string
    title: string
    intro: string
    steps: ProcessStep[]
  }
  footer: {
    image: string
    contactLabel: string
    copyright: string
    privacy: string
  }
}
