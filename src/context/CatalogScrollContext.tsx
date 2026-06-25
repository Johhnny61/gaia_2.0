import {
  createContext,
  useContext,
  type RefObject,
} from 'react'

export const CatalogScrollContext =
  createContext<RefObject<HTMLElement | null> | null>(null)

export function useCatalogScrollContainer(): RefObject<HTMLElement | null> {
  const context = useContext(CatalogScrollContext)
  if (!context) {
    throw new Error(
      'useCatalogScrollContainer must be used within CatalogScrollContext',
    )
  }
  return context
}
