import { certGroups } from '@/data/site'

export default function Certifications() {
  return (
    <section className="wrap" id="certifications" data-scene="4">
      <div className="in">
        <p className="lab">Certifications and badges</p>
        <h2>Learning that backs the work</h2>
        <p className="sub">Completed courses and certifications, with the ones closest to automation and AI first.</p>
        {certGroups.map((group) => (
          <div key={group.heading}>
            <p className="cg">{group.heading}</p>
            <ul className="certs">
              {group.items.map((c) => (
                <li key={c.name}>
                  <div>
                    <b>{c.name}</b>
                    <span>{c.type}</span>
                  </div>
                  <span>{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
