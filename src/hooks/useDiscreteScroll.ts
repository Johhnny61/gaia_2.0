import { useRef, useEffect, useCallback, type RefObject } from 'react'
import Lenis from 'lenis'

const ANIMATION_DURATION_S = 1.2
const LOCK_TIMEOUT_MS = 1500

interface UseDiscreteScrollOptions {
  containerRef: RefObject<HTMLElement | null>
  contentRef: RefObject<HTMLElement | null>
  sectionIds: readonly string[]
}

function canScrollInDirection(
  element: HTMLElement,
  deltaY: number,
): boolean {
  const { scrollTop, scrollHeight, clientHeight } = element
  const maxScroll = scrollHeight - clientHeight

  if (maxScroll <= 0) return false
  if (deltaY > 0) return scrollTop < maxScroll - 1
  if (deltaY < 0) return scrollTop > 0
  return false
}

function findScrollLockParent(
  target: EventTarget | null,
  container: HTMLElement,
): HTMLElement | null {
  let node = target as HTMLElement | null

  while (node && node !== container) {
    if (node.dataset.scrollLockIgnore !== undefined) return node
    node = node.parentElement
  }

  return null
}

function isInsideCatalogScroll(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  return el?.closest('[data-catalog-scroll]') !== null
}

function shouldIgnoreScrollEvent(
  event: WheelEvent | { target: EventTarget | null; deltaY: number; deltaX: number },
  container: HTMLElement,
): boolean {
  const { deltaY, deltaX, target } = event

  if (isInsideCatalogScroll(target) && Math.abs(deltaX) >= Math.abs(deltaY)) {
    return true
  }

  const scrollParent = findScrollLockParent(target, container)
  if (scrollParent && canScrollInDirection(scrollParent, deltaY)) return true

  return false
}

export function useDiscreteScroll({
  containerRef,
  contentRef,
  sectionIds,
}: UseDiscreteScrollOptions) {
  const lenisRef = useRef<Lenis | null>(null)
  const isAnimating = useRef(false)
  const currentIndex = useRef(0)
  const touchStart = useRef({ x: 0, y: 0 })
  const sectionCount = sectionIds.length

  const getViewportHeight = useCallback(() => {
    return containerRef.current?.clientHeight ?? window.innerHeight
  }, [containerRef])

  const scrollToIndex = useCallback(
    (index: number) => {
      const lenis = lenisRef.current
      const container = containerRef.current

      if (!lenis || !container) return
      if (index < 0 || index >= sectionCount) return
      if (isAnimating.current) return

      isAnimating.current = true
      currentIndex.current = index

      const targetY = index * getViewportHeight()

      lenis.scrollTo(targetY, {
        duration: ANIMATION_DURATION_S,
        lock: true,
      })

      window.setTimeout(() => {
        isAnimating.current = false
      }, LOCK_TIMEOUT_MS)
    },
    [containerRef, getViewportHeight, sectionCount],
  )

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const index = sectionIds.indexOf(sectionId)
      if (index !== -1) scrollToIndex(index)
    },
    [sectionIds, scrollToIndex],
  )

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!container || !content) return

    const lenis = new Lenis({
      wrapper: container,
      content,
      smoothWheel: false,
      autoRaf: true,
      lerp: 0.1,
      prevent: (node) => {
        if (node.dataset.scrollLockIgnore !== undefined) return true
        if (node.closest('[data-catalog-scroll]')) return true
        return false
      },
    })

    lenisRef.current = lenis

    const onWheel = (event: WheelEvent) => {
      if (shouldIgnoreScrollEvent(event, container)) return

      event.preventDefault()

      if (isAnimating.current) return

      const direction = event.deltaY > 0 ? 1 : event.deltaY < 0 ? -1 : 0
      if (direction === 0) return

      const nextIndex = currentIndex.current + direction
      if (nextIndex < 0 || nextIndex >= sectionCount) return

      scrollToIndex(nextIndex)
    }

    const onTouchStart = (event: TouchEvent) => {
      touchStart.current = {
        x: event.touches[0]?.clientX ?? 0,
        y: event.touches[0]?.clientY ?? 0,
      }
    }

    const onTouchEnd = (event: TouchEvent) => {
      const touch = event.changedTouches[0]
      if (!touch) return

      const deltaX = touchStart.current.x - touch.clientX
      const deltaY = touchStart.current.y - touch.clientY

      if (
        shouldIgnoreScrollEvent(
          { target: event.target, deltaY, deltaX },
          container,
        )
      ) {
        return
      }

      if (isAnimating.current) return

      const threshold = 50
      if (Math.abs(deltaY) < threshold) return
      if (Math.abs(deltaY) < Math.abs(deltaX)) return

      event.preventDefault()

      const direction = deltaY > 0 ? 1 : -1
      const nextIndex = currentIndex.current + direction
      if (nextIndex < 0 || nextIndex >= sectionCount) return

      scrollToIndex(nextIndex)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: false })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [containerRef, contentRef, scrollToIndex, sectionCount])

  return { scrollToSection, scrollToIndex, currentIndex }
}
