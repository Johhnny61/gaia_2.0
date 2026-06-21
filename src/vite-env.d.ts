/// <reference types="vite/client" />

declare module 'virtual:site-content' {
  import type { SiteContent } from './types/content'
  const content: SiteContent
  export default content
}

interface ImportMetaEnv {
  readonly VITE_TELEGRAM_BOT_TOKEN: string
  readonly VITE_TELEGRAM_CHAT_ID: string
  readonly VITE_TELEGRAM_API_BASE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
