import { useEffect } from 'react'

/**
 * Feeds the cursor position into `--spot-x` / `--spot-y` on whichever
 * `.mx-glass-hover` card is under the pointer, which drives the CSS spotlight,
 * and into `--rx` / `--ry` for the 3D tilt.
 * One delegated listener for the whole page, rAF-throttled.
 */
const useSpotlight = () => {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    let frame = 0
    let pending = null

    const apply = () => {
      frame = 0
      if (!pending) return
      const { card, x, y, w, h } = pending
      pending = null
      card.style.setProperty('--spot-x', `${x}px`)
      card.style.setProperty('--spot-y', `${y}px`)

      // every card also leans a few degrees toward the cursor
      if (w && h) {
        card.style.setProperty('--ry', `${((x / w - 0.5) * 7).toFixed(2)}deg`)
        card.style.setProperty('--rx', `${((0.5 - y / h) * 5).toFixed(2)}deg`)
      }
    }

    const onMove = (e) => {
      const card = e.target instanceof Element ? e.target.closest('.mx-glass-hover') : null
      if (!card) return

      const rect = card.getBoundingClientRect()
      pending = { card, x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width, h: rect.height }
      if (!frame) frame = requestAnimationFrame(apply)
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      document.removeEventListener('mousemove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}

export default useSpotlight
