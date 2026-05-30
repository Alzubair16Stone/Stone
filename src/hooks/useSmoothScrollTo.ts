import { useCallback } from 'react'

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3
}

/** Smooth scroll with easing (fallback when `behavior: smooth` feels too short). */
export function useSmoothScrollTo() {
  return useCallback((targetY: number, durationMs = 900) => {
    const startY = window.scrollY
    const delta = targetY - startY
    if (Math.abs(delta) < 2) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, targetY)
      return
    }

    const start = performance.now()

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const y = startY + delta * easeOutCubic(t)
      window.scrollTo(0, y)
      if (t < 1) requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
  }, [])
}
