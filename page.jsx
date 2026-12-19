import ParticleBackground from '@/components/ParticleBackground'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import WorkRail from '@/components/WorkRail'
import Stats from '@/components/Stats'
import CaseStudies from '@/components/CaseStudies'
import Experience from '@/components/Experience'
import Certifications from '@/components/Certifications'
import Outro from '@/components/Outro'

export default function Home() {
  return (
    <>
      <ParticleBackground />
      <Nav />
      <div className="bar">
        <span>Digant Joshi | 2026 | Based in India</span>
        <span>Last updated 12.2026</span>
      </div>
      <main>
        <Hero />
        <WorkRail />
        <Stats />
        <CaseStudies />
        <Experience />
        <Certifications />
        <Outro />
      </main>
    </>
  )
}
