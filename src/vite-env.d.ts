/// <reference types="vite/client" />

declare module 'virtual:site-content' {
  import type { SiteContent } from './types/content'
  const content: SiteContent
  export default content
}
