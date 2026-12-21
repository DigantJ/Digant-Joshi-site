'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import WorkflowDiagram from './WorkflowDiagram'
import { workCards } from '@/data/site'

function CardVisual({ visual, index }) {
  if (visual.type === 'workflow') {
    return <WorkflowDiagram diagram={visual.diagram} idPrefix={`rail-${index}`} label={visual.label} />
  }
  if (visual.type === 'image') {
    return (
      <Image
        src={visual.src}
        width={visual.width}
        height={visual.height}
        alt={visual.alt}
        sizes="(max-width: 760px) 80vw, 560px"
        quality={85}
      />
    )
  }
  return (
    <div>
      <b>{visual.heading}</b>
      <span>{visual.sub}</span>
    </div>
  )
}

/** Horizontal strip of project cards. Mouse users can drag it; touch users swipe. */
export default function WorkRail() {
  const railRef = useRef(null)

  useEffect(() => {
    const rail = railRef.current
    let lastLeft = 0
    let resetTimer
    let dragging = false
    let startX = 0
    let startLeft = 0
    let moved = false

    // Cards lean slightly in the direction of travel while scrolling.
    const onScroll = () => {
      const v = rail.scrollLeft - lastLeft
      lastLeft = rail.scrollLeft
      rail.style.setProperty('--sk', Math.max(-6, Math.min(6, v * 0.25)) + 'deg')
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => rail.style.setProperty('--sk', '0deg'), 120)
    }
    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return
      dragging = true
      moved = false
      startX = e.clientX
      startLeft = rail.scrollLeft
    }
    const onUp = () => {
      dragging = false
    }
    const onMove = (e) => {
      if (!dragging) return
      if (Math.abs(e.clientX - startX) > 4) moved = true
      rail.scrollLeft = startLeft - (e.clientX - startX)
    }
    const onClick = (e) => {
      if (moved) {
        e.preventDefault()
        moved = false
      }
    }

    rail.addEventListener('scroll', onScroll)
    rail.addEventListener('pointerdown', onDown)
    rail.addEventListener('click', onClick, true)
    addEventListener('pointerup', onUp)
    addEventListener('pointermove', onMove)
    return () => {
      clearTimeout(resetTimer)
      rail.removeEventListener('scroll', onScroll)
      rail.removeEventListener('pointerdown', onDown)
      rail.removeEventListener('click', onClick, true)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <section className="work" id="work" data-scene="4">
      <p className="k">Selected work</p>
      <div className="rail" id="rail" ref={railRef}>
        {workCards.map((card, i) => (
          <a key={card.href} className={card.wide ? 'wc wide' : 'wc'} href={card.href} style={{ '--c': card.color }}>
            <div className="box">
              <div className="frame" />
              <div className="vis">
                <CardVisual visual={card.visual} index={i} />
              </div>
            </div>
            <div className="cap">
              <span>{card.title}</span>
              <span>{card.tag}</span>
            </div>
          </a>
        ))}
      </div>
      <p className="hint">Swipe or drag sideways. Tap a project for the full case study.</p>
    </section>
  )
}
