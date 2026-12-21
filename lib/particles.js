// Particle background engine (plain canvas, no libraries).
// Particles glide between "scenes": 0 portrait, 1 orbits, 2 sphere, 3 India map,
// 4 wave, 5 bars, 6 spiral, 7 frame around the contact box.
// The scene changes when the section marked with data-scene crosses mid-screen.

import {
  PORTRAIT_COUNT as PM,
  PORTRAIT_ASPECT as PAS,
  PORTRAIT_B64,
  INDIA_COUNT as IM,
  INDIA_ASPECT as IAS,
  INDIA_B64,
} from './portraitData'

function decode(b64) {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

const NBSP = '\u00a0'
const RING_PHRASE = `Open to work${NBSP}${NBSP}\u00b7${NBSP}${NBSP}Freelancing since Aug 2026${NBSP}${NBSP}\u00b7${NBSP}${NBSP}`

export function createParticleScene({ canvas, arcs, ringPath, ringText, ringGroup, cursor }) {
  const g = canvas.getContext('2d')
  const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches
  const coarse = matchMedia('(pointer:coarse)').matches // phones and tablets
  const frame = { x: 100, y: 300, w: 800, h: 190 }
  const contactBox = document.querySelector('.cbox')

  const portrait = decode(PORTRAIT_B64)
  const india = decode(INDIA_B64)

  const DPR = Math.min(devicePixelRatio || 1, 1.5)
  const N = innerWidth < 700 ? 1200 : 2800
  const particles = []
  const target = [0, 0, 0]
  let W = 0
  let H = 0
  let m = 0
  let lastW = 0
  let lastH = 0
  let scene = 0
  let mx = -999
  let my = -999
  let raf = 0
  let stopped = false
  const t0 = performance.now()

  for (let i = 0; i < N; i++) {
    const u = i / N
    const k = Math.floor(u * PM)
    const k2 = Math.floor(u * IM)
    particles.push({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      z: 0,
      u,
      v: Math.random(),
      a: Math.random() * 6.283,
      px: portrait[k * 3] / 255,
      py: portrait[k * 3 + 1] / 255,
      ed: portrait[k * 3 + 2],
      mx: india[k2 * 2] / 255,
      my: india[k2 * 2 + 1] / 255,
    })
  }

  // Lay the "Open to work" text around the sphere so it fits the ring exactly.
  function layoutRing() {
    if (!W) return
    const cx = W / 2
    const cy = H * 0.46
    const r = m * 0.34 * 1.1
    const circ = 2 * Math.PI * r
    const want = Math.max(15, r * 0.082)
    ringPath.setAttribute(
      'd',
      `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy}`
    )
    const holder = ringText.parentNode
    holder.style.fontSize = '100px'
    ringText.textContent = RING_PHRASE
    const w = ringText.getComputedTextLength()
    if (!w) {
      holder.style.fontSize = want + 'px'
      return
    }
    const n = Math.max(1, Math.round(circ / ((w * want) / 100)))
    holder.style.fontSize = ((circ - 2) / (n * w)) * 100 + 'px'
    ringText.textContent = RING_PHRASE.repeat(n)
    const w2 = ringText.getComputedTextLength()
    if (w2) holder.style.fontSize = (parseFloat(holder.style.fontSize) * (circ - 3)) / w2 + 'px'
    ringGroup.style.transformOrigin = `${cx}px ${cy}px`
  }

  function size() {
    const iw = innerWidth
    const ih = innerHeight
    // On phones the browser bar shows and hides while scrolling. Ignore that
    // small height change so the animation does not jump.
    if (coarse && lastW && iw === lastW && Math.abs(ih - lastH) < 200) return
    lastW = iw
    lastH = ih
    W = iw
    H = ih
    m = Math.min(W, H)
    canvas.width = W * DPR
    canvas.height = H * DPR
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    g.setTransform(DPR, 0, 0, DPR, 0, 0)
    layoutRing()
  }

  function setTarget(p, s, t) {
    const mobile = W < 860
    if (s === 0) {
      const hh = mobile ? Math.min(H * 0.72, (W * 1.05) / PAS) : Math.min(H * 0.96, (W * 0.62) / PAS)
      const ww = hh * PAS
      const ox = W / 2
      const oy = H - hh / 2
      target[0] = ox - ww / 2 + p.px * ww + Math.sin(t * 1.3 + p.a * 3) * 1.2
      target[1] = oy - hh / 2 + p.py * hh + Math.cos(t * 1.1 + p.a * 2) * 1.2
      target[2] = 0
      return
    }
    if (s === 1) {
      const k = Math.floor(p.u * 5)
      const an = p.a + t * (0.3 + k * 0.12)
      const rx = m * (0.15 + 0.045 * k)
      target[0] = W / 2 + Math.cos(an) * (rx + (p.v - 0.5) * 14)
      target[1] = H * 0.54 + (k - 2) * m * 0.1 + Math.sin(an) * (rx * 0.22 + (p.v - 0.5) * 3) + (p.v - 0.5) * 4
      target[2] = 0
      return
    }
    if (s === 2) {
      const ph = Math.acos(1 - 2 * p.u)
      const th = p.u * N * 2.39996 + t * 0.25
      const R = m * 0.34
      target[0] = W / 2 + R * Math.sin(ph) * Math.cos(th)
      target[1] = H * 0.46 + R * Math.cos(ph)
      target[2] = R * Math.sin(ph) * Math.sin(th)
      return
    }
    if (s === 3) {
      const mh = mobile ? H * 0.5 : Math.min(H * 0.84, (W * 0.5) / IAS)
      const mw = mh * IAS
      const mox = mobile ? W / 2 : W * 0.5
      const moy = mobile ? H * 0.55 : H * 0.52
      target[0] = mox - mw / 2 + p.mx * mw + Math.sin(t + p.a * 3) * 0.8
      target[1] = moy - mh / 2 + p.my * mh + Math.cos(t * 0.9 + p.a * 2) * 0.8
      target[2] = 0
      return
    }
    if (s === 4) {
      const w = p.v - 0.5
      target[0] = (p.u * 1.3 - 0.15) * W
      target[1] = H * 0.5 + Math.sin(p.u * 7 + t * 0.6) * H * 0.14 + w * Math.cos(p.u * 5 - t * 0.4) * H * 0.22
      target[2] = w * 70
      return
    }
    if (s === 5) {
      const k5 = Math.floor(p.u * 5)
      const sr = (p.u * 5) % 1
      const sp = Math.pow(sr, 0.8)
      const hgt = H * (0.14 + 0.07 * Math.sin(k5 * 1.7 + 1))
      target[0] = W * (0.1 + (0.8 * (k5 + sp)) / 5) + Math.sin(t + p.a) * 2
      target[1] = H * 0.66 - hgt * Math.sin(Math.PI * sp) + (p.v - 0.5) * 18 * (1 - sp * 0.5)
      target[2] = 0
      return
    }
    if (s === 6) {
      const rr = Math.pow(p.v, 0.6) * m * 0.44 + 8
      const arm = Math.floor(p.a / 2.0944) * 2.0944
      const an2 = arm + rr * 0.025 + (p.u - 0.5) * 0.5 + t * 0.2
      target[0] = W * 0.62 + Math.cos(an2) * rr * 1.3
      target[1] = H / 2 + Math.sin(an2) * rr * 0.7
      target[2] = 0
      return
    }
    // scene 7: particles trace a rectangle around the contact box
    const fw = frame.w
    const fh = frame.h
    const per = 2 * (fw + fh)
    const d = p.u * per
    let x
    let y
    if (d < fw) {
      x = d
      y = 0
    } else if (d < fw + fh) {
      x = fw
      y = d - fw
    } else if (d < 2 * fw + fh) {
      x = fw - (d - fw - fh)
      y = fh
    } else {
      x = 0
      y = fh - (d - 2 * fw - fh)
    }
    target[0] = frame.x + x + (p.v - 0.5) * 14
    target[1] = frame.y + y + (p.a / 6.283 - 0.5) * 14
    target[2] = 0
  }

  function draw(now) {
    if (stopped) return
    const t = reduceMotion ? 0 : (now - t0) / 1000
    const ease = reduceMotion ? 1 : 0.06
    if (scene === 7 && contactBox) {
      const rc = contactBox.getBoundingClientRect()
      frame.x = rc.left - 24
      frame.y = rc.top - 24
      frame.w = rc.width + 48
      frame.h = rc.height + 48
    }
    g.clearRect(0, 0, W, H)
    g.fillStyle = '#fff'
    for (let i = 0; i < N; i++) {
      const p = particles[i]
      setTarget(p, scene, t)
      p.x += (target[0] - p.x) * ease
      p.y += (target[1] - p.y) * ease
      p.z += (target[2] - p.z) * ease
      let x = p.x
      let y = p.y
      const dx = x - mx
      const dy = y - my
      const d = dx * dx + dy * dy
      if (d < 9000) {
        const f = ((1 - d / 9000) * 26) / Math.sqrt(d + 1)
        x += dx * f
        y += dy * f
      }
      const sc = 1 + p.z / (m * 1.2)
      g.globalAlpha = Math.max(0.14, Math.min(0.9, 0.12 + 0.5 * sc + (scene === 0 && p.ed ? 0.18 : 0)))
      const s = 1.1 * sc + 0.5
      g.fillRect(x, y, s, s)
    }
    if (!reduceMotion) raf = requestAnimationFrame(draw)
  }

  // ----- wiring -----
  const onResize = () => {
    size()
    if (reduceMotion) draw(0)
  }
  size()
  addEventListener('resize', onResize)

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => !stopped && layoutRing())

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        scene = Number(e.target.dataset.scene)
        document.body.classList.toggle('hero', scene === 0)
        arcs.style.opacity = scene === 2 ? 1 : 0
        if (reduceMotion) draw(0)
      })
    },
    { rootMargin: '-45% 0px -45% 0px' }
  )
  document.querySelectorAll('[data-scene]').forEach((el) => io.observe(el))

  cursor.style.transform = `translate(${W / 2}px,${H * 0.47}px)`
  const onPointerMove = (e) => {
    if (e.pointerType === 'touch') return // a finger drag should not push particles
    mx = e.clientX
    my = e.clientY
    cursor.style.transform = `translate(${mx}px,${my}px)`
  }
  const onPointerLeave = () => {
    mx = my = -999
  }
  addEventListener('pointermove', onPointerMove)
  document.addEventListener('pointerleave', onPointerLeave)

  // Slowly shift the background tint as the page scrolls (skipped on touch screens: it forces repaints).
  const onScroll = () => {
    if (coarse) return
    const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
    document.documentElement.style.setProperty('--h', Math.round(235 - p * 85))
  }
  addEventListener('scroll', onScroll, { passive: true })

  raf = requestAnimationFrame(draw)

  return function destroy() {
    stopped = true
    cancelAnimationFrame(raf)
    io.disconnect()
    removeEventListener('resize', onResize)
    removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerleave', onPointerLeave)
    removeEventListener('scroll', onScroll)
  }
}
