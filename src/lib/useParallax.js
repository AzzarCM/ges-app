import { useEffect, useRef } from 'react'

/**
 * Parallax for a banner image: while its container scrolls out through the top, the image
 * moves down at `speed` times the scroll, so it seems to stay behind the content.
 * Put the returned ref on the <img>; its parent must have `overflow-hidden`.
 * Does nothing when the visitor prefers reduced motion.
 */
export function useParallax(speed = 0.35) {
  const ref = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      const image = ref.current
      if (!image) return
      const { top, height } = image.parentElement.getBoundingClientRect()
      const scrolled = Math.min(Math.max(-top, 0), height)
      image.style.transform = reducedMotion.matches ? '' : `translate3d(0, ${scrolled * speed}px, 0)`
    }
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    reducedMotion.addEventListener('change', requestUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      reducedMotion.removeEventListener('change', requestUpdate)
    }
  }, [speed])

  return ref
}
