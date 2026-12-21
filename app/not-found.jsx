import Link from 'next/link'

export const metadata = { title: 'Page not found | Digant Joshi' }

export default function NotFound() {
  return (
    <main style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', textAlign: 'center', padding: '24px' }}>
      <div>
        <h1 style={{ font: "400 clamp(40px,8vw,72px)/1 'Instrument Serif',Georgia,serif", color: '#fff', margin: '0 0 16px' }}>
          Page not found
        </h1>
        <Link href="/">Back to the home page</Link>
      </div>
    </main>
  )
}
