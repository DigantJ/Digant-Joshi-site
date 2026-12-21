import { experience } from '@/data/site'

export default function Experience() {
  return (
    <section className="wrap exp" id="experience" data-scene="4">
      <div className="in">
        <p className="lab">Experience</p>
        <h2>Where I’ve worked</h2>
        <div className="exp-box">
          <div>
            {experience.map((job) => (
              <div className="row" key={job.title}>
                <div className="d">{job.dates}</div>
                <div>
                  <h3>{job.title}</h3>
                  {job.summary && <p>{job.summary}</p>}
                  {job.bullets && (
                    <ul>
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
