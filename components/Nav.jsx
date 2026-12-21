'use client'

import { useEffect, useState } from 'react'
import { navLinks, profile } from '@/data/site'

export default function Nav() {
  const [open, setOpen] = useState(false)

  // Close the mobile menu on outside tap, Escape, scroll, or when the screen gets wide.
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e) => e.key === 'Escape' && close()
    const onDocClick = (e) => {
      if (!e.target.closest('.nav')) close()
    }
    document.addEventListener('click', onDocClick)
    addEventListener('keydown', onKey)
    addEventListener('scroll', close, { passive: true })
    return () => {
      document.removeEventListener('click', onDocClick)
      removeEventListener('keydown', onKey)
      removeEventListener('scroll', close)
    }
  }, [open])

  useEffect(() => {
    const onResize = () => innerWidth > 760 && setOpen(false)
    addEventListener('resize', onResize)
    return () => removeEventListener('resize', onResize)
  }, [])

  return (
    <nav className={open ? 'nav open' : 'nav'}>
      <b>{profile.name}</b>
      <span className="role">{profile.role}</span>
      <button
        className="nav-toggle"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="navlinks"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
      </button>
      <div className="links" id="navlinks">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
