'use client'

import { useEffect, useRef } from 'react'
import { createParticleScene } from '@/lib/particles'

/** Full-screen canvas of particles that morph as each section scrolls into view. */
export default function ParticleBackground() {
  const canvasRef = useRef(null)
  const arcsRef = useRef(null)
  const ringPathRef = useRef(null)
  const ringTextRef = useRef(null)
  const ringGroupRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    const destroy = createParticleScene({
      canvas: canvasRef.current,
      arcs: arcsRef.current,
      ringPath: ringPathRef.current,
      ringText: ringTextRef.current,
      ringGroup: ringGroupRef.current,
      cursor: cursorRef.current,
    })
    return destroy
  }, [])

  return (
    <>
      <canvas id="bg" ref={canvasRef} aria-hidden="true" />
      <svg id="arcs" ref={arcsRef} aria-hidden="true">
        <defs>
          <path id="pring" ref={ringPathRef} d="" />
        </defs>
        <g id="rg" className="rg" ref={ringGroupRef}>
          <text>
            <textPath id="rtp" ref={ringTextRef} href="#pring" />
          </text>
        </g>
      </svg>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" />
        </filter>
      </svg>
      <div className="cur" ref={cursorRef} aria-hidden="true" />
    </>
  )
}
