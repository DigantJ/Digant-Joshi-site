import { intro, profile, statement } from '@/data/site'

// The opening screens. The particle background draws the portrait, orbits, sphere and map
// behind these sections; the text just sits on top.
export default function Hero() {
  return (
    <>
      <section className="ch" data-scene="0" id="top">
        <h1 className="sr">{profile.name}, automation and AI builder</h1>
        <span className="scroll">Scroll</span>
      </section>
      <section className="ch" data-scene="1">
        <p className="intro">{intro}</p>
      </section>
      <section className="ch" data-scene="2" aria-label="Open to work. Freelancing since August 2026." />
      <section className="ch" data-scene="3">
        <p className="maplab">Based in India</p>
      </section>
      <section className="ch" data-scene="4" id="about">
        <p className="statement">{statement}</p>
      </section>
    </>
  )
}
