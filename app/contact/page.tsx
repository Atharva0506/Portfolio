import { Metadata } from 'next'
import ContactForm from '@/components/contact-form'
import ContactOptions from '@/components/contact-options'
import PageTransition from '@/components/page-transition'
import Breadcrumbs from '@/components/breadcrumbs'
import { SITE_URL, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Atharva Naik, Backend & AI Engineer, about full-time roles, freelance AI and backend projects, or open-source collaboration. Email, LinkedIn, résumé and a contact form.',
  keywords: [
    'hire backend and AI engineer',
    'contact Atharva Naik',
    'freelance AI developer India',
    'FastAPI and LangChain developer',
    'LLM application developer for hire'
  ],
  openGraph: {
    title: 'Contact | Atharva Naik',
    description:
      'Full-time roles, freelance AI and backend projects, or open-source collaboration.',
    type: 'website',
    url: `${SITE_URL}/contact`
  },
  alternates: {
    canonical: `${SITE_URL}/contact`
  }
}

export default function Contact() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Atharva Naik',
    description:
      'Get in touch about full-time roles, freelance projects or open-source collaboration.',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@type': 'Person',
      name: site.name,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      url: SITE_URL,
      sameAs: [site.links.github, site.links.linkedin]
    }
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageTransition>
        <section className='pb-24 pt-24 md:pt-40'>
          <div className='container max-w-3xl'>
            <Breadcrumbs items={[{ label: 'Contact', href: '/contact' }]} />
            <h1 className='title'>Let&apos;s Talk</h1>
            <p className='mt-3 text-muted-foreground'>
              I&apos;m available now for full-time backend and AI roles, and for
              freelance projects: AI features, APIs, and CI/CD or deployment
              work. Email or LinkedIn is the quickest way to reach me.
            </p>

            <div className='mt-10'>
              <ContactOptions />
            </div>

            <div id='message' className='mt-16 scroll-mt-28'>
              <h2 className='text-xl font-semibold'>Send a message</h2>
              <p className='mt-2 text-sm text-muted-foreground'>
                For projects, a line or two about the goal, the timeline and
                your budget range helps me reply with something useful.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </PageTransition>
    </>
  )
}
