import { useEffect } from 'react'

/**
 * Reveals every [data-rv] element once it scrolls into view.
 * Elements already above the fold stay untouched, so there is no blank first paint.
 * Pass the route key so reveals re-arm after a page change.
 */
const useScrollReveal = (key) => {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    // wait a frame so the new route's DOM exists
    let io
    const raf = requestAnimationFrame(() => {
      const els = document.querySelectorAll('[data-rv]')
      if (!els.length) return

      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return
            en.target.classList.add('mx-shown')
            io.unobserve(en.target)
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      )

      els.forEach((el) => {
        el.classList.remove('mx-shown')
        const rect = el.getBoundingClientRect()
        if (rect.top > window.innerHeight) {
          el.classList.add('mx-hidden')
          io.observe(el)
        } else {
          el.classList.remove('mx-hidden')
        }
      })
    })

    return () => {
      cancelAnimationFrame(raf)
      if (io) io.disconnect()
    }
  }, [key])
}

export default useScrollReveal
