import { useRef, useEffect, useCallback, useState, type RefObject } from 'react'
import Lenis from 'lenis'

const ANIMATION_DURATION_S = 1.0
const LOCK_TIMEOUT_MS = 1300

interface UseDiscreteHorizontalScrollOptions {
  containerRef: RefObject<HTMLElement | null>
  contentRef: RefObject<HTMLElement | null>
  slideCount: number
}

function isHorizontalIntent(deltaX: number, deltaY: number): boolean {
  return Math.abs(deltaX) >= Math.abs(deltaY)
}

export function useDiscreteHorizontalScroll({
  containerRef,
  contentRef,
  slideCount,
}: UseDiscreteHorizontalScrollOptions) {
  const lenisRef = useRef<Lenis | null>(null)
  const isAnimating = useRef(false)
  const currentIndex = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStart = useRef({ x: 0, y: 0 })

  const getViewportWidth = useCallback(() => {
    return containerRef.current?.clientWidth ?? window.innerWidth
  }, [containerRef])

  const scrollToIndex = useCallback(
    (index: number) => {
      const lenis = lenisRef.current
      const container = containerRef.current

      if (!lenis || !container) return
      if (index < 0 || index >= slideCount) return
      if (isAnimating.current) return

      isAnimating.current = true
      currentIndex.current = index
      setActiveIndex(index)

      const targetX = index * getViewportWidth()

      lenis.scrollTo(targetX, {
        duration: ANIMATION_DURATION_S,
        lock: true,
      })

      window.setTimeout(() => {
        isAnimating.current = false
      }, LOCK_TIMEOUT_MS)
    },
    [containerRef, getViewportWidth, slideCount],
  )

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!container || !content) return

    const lenis = new Lenis({
      wrapper: container,
      content,
      orientation: 'horizontal',
      smoothWheel: false,
      autoRaf: true,
      lerp: 0.1,
    })

    lenisRef.current = lenis

    const isInsideContainer = (target: EventTarget | null) =>
      container.contains(target as Node)

    const onWheel = (event: WheelEvent) => {
      if (!isInsideContainer(event.target)) return
      if (!isHorizontalIntent(event.deltaX, event.deltaY)) return

      event.preventDefault()
      event.stopPropagation()

      if (isAnimating.current) return

      const direction = event.deltaX > 0 ? 1 : event.deltaX < 0 ? -1 : 0
      if (direction === 0) return

      const nextIndex = currentIndex.current + direction
      if (nextIndex < 0 || nextIndex >= slideCount) return

      scrollToIndex(nextIndex)
    }

    const onTouchStart = (event: TouchEvent) => {
      if (!isInsideContainer(event.target)) return

      touchStart.current = {
        x: event.touches[0]?.clientX ?? 0,
        y: event.touches[0]?.clientY ?? 0,
      }
    }

    const onTouchEnd = (event: TouchEvent) => {
      if (!isInsideContainer(event.target)) return

      const touch = event.changedTouches[0]
      if (!touch) return

      const deltaX = touchStart.current.x - touch.clientX
      const deltaY = touchStart.current.y - touch.clientY

      if (!isHorizontalIntent(deltaX, deltaY)) return

      if (isAnimating.current) return

      const threshold = 50
      if (Math.abs(deltaX) < threshold) return

      event.preventDefault()
      event.stopPropagation()

      const direction = deltaX > 0 ? 1 : -1
      const nextIndex = currentIndex.current + direction
      if (nextIndex < 0 || nextIndex >= slideCount) return

      scrollToIndex(nextIndex)
    }

    window.addEventListener('wheel', onWheel, { passive: false, capture: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: false, capture: true })

    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true })
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd, { capture: true })
      lenis.destroy()
      lenisRef.current = null
    }
  }, [containerRef, contentRef, scrollToIndex, slideCount])

  return { scrollToIndex, activeIndex }
}
