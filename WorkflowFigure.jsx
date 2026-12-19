'use client'

import { useEffect, useRef, useState } from 'react'
import WorkflowDiagram from './WorkflowDiagram'

/**
 * Shows the drawn workflow diagram. If a real n8n screenshot exists at `screenshot`,
 * it replaces the drawing automatically. If the file is missing, the drawing stays.
 */
export default function WorkflowFigure({ id, diagram, label, screenshot, screenshotAlt, caption }) {
  const [real, setReal] = useState(false)
  const [missing, setMissing] = useState(false)
  const imgRef = useRef(null)

  // The image may finish loading before React attaches onLoad, so check once on mount.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete) {
      if (img.naturalWidth > 0) setReal(true)
      else setMissing(true)
    }
  }, [])

  return (
    <figure className={real ? 'canvas real' : 'canvas'}>
      <WorkflowDiagram diagram={diagram} idPrefix={`case-${id}`} label={label} />
      {screenshot && !missing && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          className="shot"
          src={screenshot}
          alt={screenshotAlt}
          onLoad={() => setReal(true)}
          onError={() => setMissing(true)}
        />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
