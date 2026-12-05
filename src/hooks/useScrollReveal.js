import { useEffect } from 'react'

/**
 * Reveals every [data-rv] element once it scrolls into view (a 3D swing-up, see CSS).
 * Elements arriving together are staggered so a row of cards unfolds one by one.
 * Elements already above the fold stay untouched, so there is no blank first paint.
 * Pass the route key so reveals re-arm after a page change.
 */
const useScrollReveal = (key) => {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    // wait a frame so the new route's DOM exists
    let io
    const timers = []
    const raf = requestAnimationFrame(() => {
      const els = document.querySelectorAll('[data-rv]')
      if (!els.length) return

      io = new IntersectionObserver(
        (entries) => {
          let n = 0
          entries.forEach((en) => {
            if (!en.isIntersecting) return
            const el = en.target
            const delay = Math.min(n++, 5) * 90
            el.style.transitionDelay = `${delay}ms`
            el.classList.add('mx-shown')
            io.unobserve(el)
            // once it has landed, hand the element back to its normal hover transitions
            timers.push(setTimeout(() => {
              el.style.transitionDelay = ''
              el.classList.remove('mx-hidden', 'mx-shown')
            }, delay + 1000))
          })
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      )

      els.forEach((el) => {
        el.classList.remove('mx-shown')
        el.style.transitionDelay = ''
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
      timers.forEach(clearTimeout)
      if (io) io.disconnect()
    }
  }, [key])
}

export default useScrollReveal
