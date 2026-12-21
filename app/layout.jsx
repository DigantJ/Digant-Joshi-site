import './globals.css'
import { profile } from '@/data/site'

const title = 'Digant Joshi | Automation, AI and Product'
const description =
  'Digant Joshi builds n8n automations, works with AI and thinks like a product manager. Freelancing since August 2026. B.Tech CSE, CGPA 9.30, one filed patent application. Open to work.'
const shareText = 'Automation, AI and product thinking. Case studies and live tryouts. Open to work.'

export const metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: shareText,
    type: 'website',
    url: '/',
    images: [{ url: '/og-image.png' }],
  },
  twitter: { card: 'summary_large_image', title, description: shareText, images: ['/og-image.png'] },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1f1f22',
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.url,
  email: profile.email,
  jobTitle: profile.role,
  sameAs: [profile.linkedin, profile.github],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      </head>
      {/* "hero" is toggled by the particle engine while scrolling, so React must not fight it. */}
      <body className="hero" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
