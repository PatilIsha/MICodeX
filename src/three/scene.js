import * as THREE from 'three'

/**
 * Site-wide WebGL backdrop.
 *  - an endless star field with real depth that the camera flies down through as the page scrolls
 *  - small wireframe shapes drifting past at different depths
 *  - one "core" crystal with orbit rings: it sits behind the hero visual / page header
 *    (any element marked [data-orb]) and glides from side to side once that scrolls away
 * Returns a dispose function.
 */
const COLORS = [0x9fa1ff, 0xaee2ff, 0xf0abfc]
const CAM_Z = 10
const FOV = 55
const TILE_H = 34 // world height of one repeating star tile
const SCROLL_K = 0.0042 // world units the camera drops per scrolled pixel

const dotTexture = () => {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.25, 'rgba(255,255,255,.75)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

// deterministic pseudo-random so every tile copy lines up and reloads look the same
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

export default function createScene(canvas) {
  const small = window.innerWidth < 760
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !small, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75))
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  scene.fog = new THREE.Fog(0x07040f, 9, 36)
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80)
  camera.position.set(0, 0, CAM_Z)

  const disposables = []
  const track = (o) => { disposables.push(o); return o }
  const dot = track(dotTexture())

  /* ------------------------------------------------------------ star tiles */
  const rand = rng(7)
  const starCount = small ? 520 : 1300
  const pos = new Float32Array(starCount * 3)
  const col = new Float32Array(starCount * 3)
  const tmp = new THREE.Color()
  for (let i = 0; i < starCount; i++) {
    pos[i * 3] = (rand() - 0.5) * 52
    pos[i * 3 + 1] = (rand() - 0.5) * TILE_H
    pos[i * 3 + 2] = -24 + rand() * 30
    tmp.setHex(COLORS[Math.floor(rand() * 3)]).lerp(new THREE.Color(0xffffff), rand() * 0.5)
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b
  }
  const starGeo = track(new THREE.BufferGeometry())
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
  const starMat = track(new THREE.PointsMaterial({
    size: 0.16, map: dot, vertexColors: true, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  }))

  // drifting wireframe shapes, kept toward the edges so they never sit under body text
  const shapeGeos = [
    new THREE.OctahedronGeometry(0.9, 0),
    new THREE.TetrahedronGeometry(1, 0),
    new THREE.IcosahedronGeometry(0.85, 0),
    new THREE.TorusGeometry(0.75, 0.26, 6, 14),
    new THREE.BoxGeometry(1.1, 1.1, 1.1)
  ].map((g) => { const e = track(new THREE.EdgesGeometry(g)); g.dispose(); return e })
  const shapeMats = COLORS.map((c) => track(new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.42 })))
  const shapeCount = small ? 5 : 9
  const shapeDefs = []
  for (let i = 0; i < shapeCount; i++) {
    const side = i % 2 ? 1 : -1
    shapeDefs.push({
      geo: shapeGeos[i % shapeGeos.length],
      mat: shapeMats[i % 3],
      side,
      fx: 0.84 + rand() * 0.3, // fraction of the half-width visible at this depth
      y: -TILE_H / 2 + ((i + 0.5) / shapeCount) * TILE_H,
      z: -9 + rand() * 9,
      s: 0.6 + rand() * 1.1,
      spin: [(rand() - 0.5) * 0.5, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.3],
      phase: rand() * 6.28
    })
  }

  const spinners = []
  const tiles = [-1, 0, 1].map(() => {
    const tile = new THREE.Group()
    tile.add(new THREE.Points(starGeo, starMat))
    shapeDefs.forEach((d) => {
      const m = new THREE.LineSegments(d.geo, d.mat)
      m.position.set(0, d.y, d.z)
      m.scale.setScalar(d.s)
      m.userData = d
      spinners.push(m)
      tile.add(m)
    })
    scene.add(tile)
    return tile
  })

  /* --------------------------------------------------------------- the core */
  const core = new THREE.Group()
  scene.add(core)

  const solidGeo = track(new THREE.IcosahedronGeometry(1.25, 0))
  const solidMat = track(new THREE.MeshStandardMaterial({
    color: 0x2a2060, metalness: 0.55, roughness: 0.22, flatShading: true,
    emissive: 0x3a2f9a, emissiveIntensity: 0.55
  }))
  const solid = new THREE.Mesh(solidGeo, solidMat)
  core.add(solid)

  const cageSrc = new THREE.IcosahedronGeometry(2, 1)
  const cageGeo = track(new THREE.EdgesGeometry(cageSrc))
  const cageMat = track(new THREE.LineBasicMaterial({ color: 0x9fa1ff, transparent: true, opacity: 0.5 }))
  const cage = new THREE.LineSegments(cageGeo, cageMat)
  core.add(cage)

  const nodeGeo = track(new THREE.BufferGeometry())
  nodeGeo.setAttribute('position', cageSrc.getAttribute('position').clone())
  cageSrc.dispose()
  const nodeMat = track(new THREE.PointsMaterial({
    size: 0.2, map: dot, color: 0xaee2ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  }))
  cage.add(new THREE.Points(nodeGeo, nodeMat))

  const rings = [
    { r: 2.75, c: 0x9fa1ff, rot: [1.25, 0.2, 0], speed: 0.5 },
    { r: 3.15, c: 0xaee2ff, rot: [1.75, 0.75, 0.4], speed: -0.36 },
    { r: 3.55, c: 0xf0abfc, rot: [0.95, -0.7, 0.2], speed: 0.27 }
  ].map((d) => {
    const holder = new THREE.Group()
    holder.rotation.set(...d.rot)
    const geo = track(new THREE.TorusGeometry(d.r, 0.011, 6, 160))
    const mat = track(new THREE.MeshBasicMaterial({ color: d.c, transparent: true, opacity: 0.6 }))
    const ring = new THREE.Mesh(geo, mat)
    const satGeo = track(new THREE.SphereGeometry(0.085, 14, 14))
    const satMat = track(new THREE.MeshBasicMaterial({ color: d.c }))
    const sat = new THREE.Mesh(satGeo, satMat)
    sat.position.set(d.r, 0, 0)
    const halo = new THREE.Sprite(track(new THREE.SpriteMaterial({
      map: dot, color: d.c, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending
    })))
    halo.scale.setScalar(0.7)
    sat.add(halo)
    ring.add(sat)
    holder.add(ring)
    core.add(holder)
    return { ring, speed: d.speed }
  })

  // soft glow behind the crystal
  const glow = new THREE.Sprite(track(new THREE.SpriteMaterial({
    map: dot, color: 0x7f7cff, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending
  })))
  glow.scale.setScalar(9)
  glow.position.z = -1
  core.add(glow)

  scene.add(new THREE.AmbientLight(0x8f8cff, 1.1))
  const keyLight = new THREE.PointLight(0xaee2ff, 90, 40)
  const rimLight = new THREE.PointLight(0xf0abfc, 70, 40)
  scene.add(keyLight, rimLight)

  /* ------------------------------------------------------------------ state */
  let w = 1, h = 1, visH = 1, visW = 1
  let mx = 0, my = 0, pmx = 0, pmy = 0
  let anchor = null
  let anchorCheck = 0
  let first = true
  const target = new THREE.Vector3()
  let targetScale = 1

  const resize = () => {
    w = window.innerWidth
    h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    visH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2))
    visW = visH * camera.aspect
  }
  resize()

  const onMove = (e) => {
    mx = e.clientX / w - 0.5
    my = e.clientY / h - 0.5
  }
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', onMove, { passive: true })

  const clock = new THREE.Clock()
  let raf = 0
  let running = true

  const frame = () => {
    if (!running) return
    raf = requestAnimationFrame(frame)
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime
    const sy = window.scrollY
    const camY = -sy * SCROLL_K

    // camera: drops with the scroll, leans with the pointer
    pmx += (mx - pmx) * 0.05
    pmy += (my - pmy) * 0.05
    camera.position.set(pmx * 1.3, camY - pmy * 0.9, CAM_Z)
    camera.lookAt(pmx * 0.35, camY - pmy * 0.25, 0)

    // keep three star tiles wrapped around the camera
    const base = Math.round(camY / TILE_H)
    tiles.forEach((tile, i) => { tile.position.y = (base + i - 1) * TILE_H })
    for (const m of spinners) {
      const d = m.userData
      m.rotation.x += d.spin[0] * dt
      m.rotation.y += d.spin[1] * dt
      m.rotation.z += d.spin[2] * dt
      m.position.y = d.y + Math.sin(t * 0.5 + d.phase) * 0.45
      // pinned to the screen edges whatever the depth, so they frame the content
      m.position.x = d.side * d.fx * (visW / 2) * ((CAM_Z - d.z) / CAM_Z)
    }

    // where should the core be?
    if (--anchorCheck <= 0 || (anchor && !anchor.isConnected)) {
      anchor = document.querySelector('[data-orb]')
      anchorCheck = 20
    }
    let pinned = false
    if (anchor) {
      const r = anchor.getBoundingClientRect()
      if (r.width > 0 && r.bottom > -h * 0.25 && r.top < h) {
        pinned = true
        // "peek": rise from behind the top-right corner of the box instead of hiding under it
        const peek = anchor.dataset.orb === 'peek'
        const px = r.left + r.width * (peek ? 0.8 : 0.5)
        const py = r.top + r.height * (peek ? 0.06 : 0.5)
        target.set((px / w - 0.5) * visW, camY + (0.5 - py / h) * visH, peek ? -1 : 0)
        // outer ring is 3.55 units
        const span = peek ? r.width * 0.34 : Math.min(r.width, r.height * 1.5) * 0.6
        targetScale = (span / w) * visW / 3.55
      }
    }
    if (!pinned) {
      // free flight: hug alternate edges of the viewport, further back
      // free flight: hug alternate edges of the viewport; to change sides it dives
      // deep into the fog rather than sliding across the text
      const side = Math.tanh(Math.sin(sy * 0.0021) * 3.2)
      const edge = Math.abs(side)
      target.set(
        // ~0.72 would put its centre on the viewport edge at this depth: half in, half out
        side * visW * (small ? 0.74 : 0.77),
        camY + Math.cos(sy * 0.0016) * visH * 0.16,
        -4.5 - (1 - edge) * 22
      )
      targetScale = (small ? 0.46 : 0.68) * (0.35 + 0.65 * edge)
    }
    const k = first ? 1 : 1 - Math.pow(0.0016, dt)
    first = false
    core.position.lerp(target, k)
    core.scale.setScalar(core.scale.x + (targetScale - core.scale.x) * k)

    const spin = t * 0.22 + sy * 0.0016
    solid.rotation.set(spin * 0.9, spin * 1.2, 0)
    cage.rotation.set(-spin * 0.45, spin * 0.6, spin * 0.2)
    core.rotation.set(pmy * 0.5, pmx * 0.7, 0)
    for (const r of rings) r.ring.rotation.z += r.speed * dt
    glow.material.opacity = 0.26 + Math.sin(t * 1.3) * 0.07

    keyLight.position.set(core.position.x + 4, core.position.y + 3.5, 5)
    rimLight.position.set(core.position.x - 4.5, core.position.y - 2.5, 3.5)

    renderer.render(scene, camera)
  }

  const onVisibility = () => {
    if (document.hidden) {
      running = false
      cancelAnimationFrame(raf)
    } else if (!running) {
      running = true
      clock.getDelta()
      frame()
    }
  }
  document.addEventListener('visibilitychange', onVisibility)
  frame()

  return () => {
    running = false
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('visibilitychange', onVisibility)
    disposables.forEach((d) => d.dispose())
    renderer.dispose()
  }
}
