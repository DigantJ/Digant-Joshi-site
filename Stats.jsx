import { stats } from '@/data/site'

export default function Stats() {
  return (
    <div className="panelwrap" data-scene="4">
      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
