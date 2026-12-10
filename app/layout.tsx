import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'

import { cn } from '@/lib/utils'

import './globals.css'
import Providers from '@/components/providers'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { UbuntuPortfolioIntroduction } from '@/components/UbuntuPortfolioIntroduction'
import { ScrollToTop } from '@/components/scroll-to-top'
import { GoogleAnalytics } from '@next/third-parties/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://atharvanaik.me'),

  title: {
    default: 'Atharva Naik | Backend & AI Engineer – FastAPI, LangGraph, Go',
    template: '%s | Atharva Naik'
  },

  description:
    'Backend & AI Engineer in Pune, India. Google Summer of Code 2026 (AOSSIE). Builds LLM apps with LangGraph and FastAPI, Go services, and the CI/CD to ship them. Case studies, résumé and contact.',

  keywords: [
    'Atharva Naik portfolio',
    'backend and AI engineer',
    'Google Summer of Code 2026 AOSSIE',
    'AI full stack developer',
    'LLM application developer',
    'LangChain engineer',
    'FastAPI developer',
    'Next.js developer portfolio',
    'RAG systems engineer',
    'multi-agent AI developer',
    'Python AI backend developer',
    'AI developer in India'
  ],

  authors: [{ name: 'Atharva Naik' }],
  creator: 'Atharva Naik',
  publisher: 'Atharva Naik',

  icons: {
    icon: '/favicon.png'
  },

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://atharvanaik.me',
    siteName: 'Atharva Naik Portfolio',
    title: 'Atharva Naik | Backend & AI Engineer',
    description:
      'Backend & AI Engineer. Google Summer of Code 2026 at AOSSIE. LLM apps, FastAPI and Go backends, and the CI/CD to ship them.',
    images: [
      {
        url: '/images/authors/preview.jpeg',
        width: 1200,
        height: 630,
        alt: 'Atharva Naik Portfolio'
      }
    ]
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Atharva Naik | Backend & AI Engineer',
    description:
      'Backend & AI Engineer. Google Summer of Code 2026 at AOSSIE. LLM apps, FastAPI and Go backends.',
    images: ['/images/authors/preview.jpeg']
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },

  alternates: {
    canonical: 'https://atharvanaik.me'
  },

  manifest: '/manifest.json',

  verification: {
    google: 'PcdpjtHSzybn4X3M94M79xBzQmcw_2TqqncD154v35I'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={cn(
          'flex min-h-screen flex-col font-sans antialiased',
          inter.variable,
          playfair.variable
        )}
      >
        <Providers>
          <Header />
          <main className='grow'>{children}</main>
          <Footer />
          <UbuntuPortfolioIntroduction />
          <ScrollToTop />
        </Providers>

        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Atharva Naik',
              url: 'https://atharvanaik.me',
              image: 'https://atharvanaik.me/favicon.png',
              jobTitle: 'Backend & AI Engineer',
              email: 'mailto:atharvan.coder@gmail.com',
              description:
                'Backend & AI Engineer building LLM apps, multi-agent systems and backends with Python, FastAPI, LangGraph and Go. Completed Google Summer of Code 2026 with AOSSIE.',
              award: 'Google Summer of Code 2026 contributor (AOSSIE)',
              memberOf: {
                '@type': 'Organization',
                name: 'AOSSIE',
                url: 'https://aossie.org'
              },
              knowsAbout: [
                'Artificial Intelligence',
                'Large Language Models',
                'LangChain',
                'FastAPI',
                'Next.js',
                'Python',
                'RAG Systems',
                'Multi-Agent AI',
                'Go',
                'Docker',
                'CI/CD'
              ],
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Savitribai Phule Pune University'
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Pune',
                addressCountry: 'IN'
              },
              sameAs: [
                'https://github.com/Atharva0506',
                'https://www.linkedin.com/in/atharva0506',
                'https://x.com/Atharva_0506',
                'https://g.dev/Atharva0506'
              ]
            })
          }}
        />
      </body>
    </html>
  )
}
