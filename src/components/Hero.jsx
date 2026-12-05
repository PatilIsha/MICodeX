import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Counter from './Counter'
import { STATS, WHATSAPP_URL } from '../data/site'

const CHIPS = [
  { cls: 'mx-chip3d-a', icon: 'bi-lightning-charge-fill', label: 'Fast Delivery' },
  { cls: 'mx-chip3d-b', icon: 'bi-shield-check', label: 'Secure by Default' },
  { cls: 'mx-chip3d-c', icon: 'bi-phone', label: 'Mobile First' }
]

const Hero = () => {
  const heroRef = useRef(null)
  const stageRef = useRef(null)

  // the whole visual leans toward the pointer; --hx/--hy run from -1 to 1
  useEffect(() => {
    const hero = heroRef.current
    const stage = stageRef.current
    if (!hero || !stage || window.matchMedia('(hover: none)').matches) return

    let frame = 0
    let next = null
    const apply = () => {
      frame = 0
      if (!next) return
      stage.style.setProperty('--hx', next.x.toFixed(3))
      stage.style.setProperty('--hy', next.y.toFixed(3))
    }
    const onMove = (e) => {
      const r = hero.getBoundingClientRect()
      next = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 }
      if (!frame) frame = requestAnimationFrame(apply)
    }
    const onLeave = () => {
      next = { x: 0, y: 0 }
      if (!frame) frame = requestAnimationFrame(apply)
    }

    hero.addEventListener('mousemove', onMove, { passive: true })
    hero.addEventListener('mouseleave', onLeave)
    return () => {
      hero.removeEventListener('mousemove', onMove)
      hero.removeEventListener('mouseleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
  <header id="hero" className="mx-hero" ref={heroRef}>
    <div className="mx-hero-grid-bg"></div>
    <div className="mx-blob-a"></div>
    <div className="mx-blob-b"></div>

    <div className="mx-shell mx-hero-inner">
      <div>
        <div className="mx-badge">
          <span className="mx-badge-dot"></span>
          <span className="mx-badge-text">SOFTWARE DEVELOPMENT</span>
        </div>

        <h1>
          Better Solutions<br />
          For Your <span className="mx-shimmer">Business</span>
        </h1>

        <p className="mx-hero-copy">
          We build modern websites, mobile apps and custom software using the latest
          technologies — engineered to help your business grow.
        </p>

        <div className="mx-btn-row">
          <Link to="/contact" className="mx-btn mx-btn-solid">
            Get Started <i className="bi bi-arrow-right mx-arrow"></i>
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mx-btn mx-btn-glass">
            <i className="bi bi-whatsapp"></i> WhatsApp Us
          </a>
        </div>

        <div className="mx-stats">
          {STATS.map((s) => (
            <Counter key={s.label} value={s.n} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>

      {/* [data-orb]: the WebGL crystal rises from behind this box */}
      <div className="mx-hero-visual" data-orb="peek">
        <div className="mx-stage3d" ref={stageRef}>
        <div className="mx-window">
          <div className="mx-window-bar">
            <span className="mx-dot mx-dot-r"></span>
            <span className="mx-dot mx-dot-y"></span>
            <span className="mx-dot mx-dot-g"></span>
            <span className="mx-window-file">micodex — build.js</span>
          </div>

          <div className="mx-code">
            <div>
              <span className="mx-c-key">const</span> <span className="mx-c-var">client</span>{' '}
              <span className="mx-c-pun">=</span> <span className="mx-c-str">'Your Business'</span>
              <span className="mx-c-pun">;</span>
            </div>
            <div>
              <span className="mx-c-key">const</span> <span className="mx-c-var">stack</span>{' '}
              <span className="mx-c-pun">=</span> <span className="mx-c-pun">[</span>
              <span className="mx-c-str">'React'</span><span className="mx-c-pun">,</span>{' '}
              <span className="mx-c-str">'Node'</span><span className="mx-c-pun">,</span>{' '}
              <span className="mx-c-str">'AWS'</span><span className="mx-c-pun">];</span>
            </div>
            <div>
              <span className="mx-c-kw">await</span> <span className="mx-c-var">micodex</span>
              <span className="mx-c-pun">.</span><span className="mx-c-fn">build</span>
              <span className="mx-c-pun">({'{'}</span> <span className="mx-c-var">client</span>
              <span className="mx-c-pun">,</span> <span className="mx-c-var">stack</span>{' '}
              <span className="mx-c-pun">{'}'});</span>
            </div>
            <div className="mx-c-com">
              // → deployed in record time <span className="mx-caret"></span>
            </div>
          </div>

          <div className="mx-window-foot">
            <div className="mx-metric">
              <div className="mx-metric-label">UPTIME</div>
              <div className="mx-metric-value">99.9%</div>
            </div>
            <div className="mx-metric mx-metric-alt">
              <div className="mx-metric-label">PERFORMANCE</div>
              <div className="mx-metric-value">A+</div>
            </div>
          </div>
        </div>

        {/* glass chips floating in front of the window, each at its own depth */}
        {CHIPS.map((c) => (
          <div className={`mx-chip3d ${c.cls}`} key={c.label}>
            <i className={`bi ${c.icon}`}></i>
            {c.label}
          </div>
        ))}
        </div>
      </div>
    </div>
  </header>
  )
}

export default Hero
