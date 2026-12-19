import { Fragment } from 'react'
import Image from 'next/image'
import RichText from './RichText'
import WorkflowFigure from './WorkflowFigure'
import { caseStudies } from '@/data/site'

function Media({ study }) {
  const media = study.media
  if (media.type === 'workflow') {
    return (
      <WorkflowFigure
        id={study.id}
        diagram={media.diagram}
        label={media.label}
        screenshot={media.screenshot}
        screenshotAlt={media.screenshotAlt}
        caption={media.caption}
      />
    )
  }
  if (media.type === 'facts') {
    return (
      <ul className="facts">
        {media.facts.map((f) => (
          <li key={f}>
            <RichText text={f} />
          </li>
        ))}
      </ul>
    )
  }
  return (
    <div className="shots">
      {media.shots.map((shot) => (
        <figure key={shot.src} className={shot.narrow ? 'narrow' : undefined}>
          <Image
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            sizes="(max-width: 820px) 100vw, 560px"
            quality={85}
            loading="lazy"
          />
          <figcaption>{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function CaseStudies() {
  return (
    <section className="wrap" id="case-studies" data-scene="4">
      <div className="in">
        <p className="lab">Case studies</p>
        <h2>Problems I’ve worked on</h2>
        <p className="sub">Each one starts with a question a real person would ask, then shows what I built.</p>
        {caseStudies.map((study) => (
          <article className="case" id={study.id} key={study.id}>
            <div>
              <p className="meta">
                <b>{study.num}</b>
                {study.kind}
              </p>
              <h3>{study.title}</h3>
              <p className="q">{study.question}</p>
              <dl>
                {study.details.map(([term, text]) => (
                  <Fragment key={term}>
                    <dt>{term}</dt>
                    <dd>{text}</dd>
                  </Fragment>
                ))}
              </dl>
              <p className="links">
                {study.links.map((l) => (
                  <a key={l.href} href={l.href} target={l.external ? '_blank' : undefined} rel={l.external ? 'noopener' : undefined}>
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
            <Media study={study} />
          </article>
        ))}
      </div>
    </section>
  )
}
