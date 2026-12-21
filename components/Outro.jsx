import { outro, profile } from '@/data/site'

export default function Outro() {
  return (
    <>
      <section className="ch more" data-scene="5">
        <p>{outro[0]}</p>
      </section>
      <section className="ch more" data-scene="6">
        <p>{outro[1]}</p>
      </section>
      <section className="ch contact" data-scene="7" id="contact">
        <div className="cbox">
          <p className="k">Get in touch</p>
          <a className="mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p className="sm">
            <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            {' \u00a0|\u00a0 '}
            <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
            {' \u00a0|\u00a0 '}
            <a href={profile.resume} target="_blank" rel="noopener">Resume</a>
          </p>
        </div>
      </section>
    </>
  )
}
