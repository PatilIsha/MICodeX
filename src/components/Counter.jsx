import React, { useEffect, useRef } from 'react'

/** Counts up from 0 to `value` the first time it scrolls into view. */
const Counter = ({ value, suffix = '', label }) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (!('IntersectionObserver' in window)) {
      el.textContent = String(value)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return
          const start = performance.now()
          const tick = (t) => {
            const p = Math.min((t - start) / 1500, 1)
            el.textContent = Math.round(value * (1 - Math.pow(1 - p, 3)))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          io.unobserve(en.target)
        })
      },
      { threshold: 0.4 }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [value])

  return (
    <div>
      <div className="mx-stat-num">
        <span ref={ref}>0</span>
        <span>{suffix}</span>
      </div>
      <div className="mx-stat-label">{label}</div>
    </div>
  )
}

export default Counter
