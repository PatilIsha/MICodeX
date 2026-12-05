import React, { useEffect, useRef } from 'react'

/**
 * Fixed WebGL canvas behind the whole site. three.js is loaded on demand so it
 * never blocks first paint; skipped for reduced-motion users and when WebGL is missing.
 */
const Background3D = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let dispose
    let cancelled = false

    import('../three/scene')
      .then(({ default: createScene }) => {
        if (cancelled || !ref.current) return
        try {
          dispose = createScene(ref.current)
          ref.current.classList.add('mx-bg3d-on')
        } catch (err) {
          // no WebGL: the CSS aurora background simply stays as it is
        }
      })
      .catch(() => {})

    return () => {
      cancelled = true
      if (dispose) dispose()
    }
  }, [])

  return <canvas ref={ref} className="mx-bg3d" aria-hidden="true"></canvas>
}

export default Background3D
