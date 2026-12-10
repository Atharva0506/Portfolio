import { Metadata } from 'next'
import Projects from '@/components/projects'
import { projects } from '@/lib/data'
import PageTransition from '@/components/page-transition'
import Breadcrumbs from '@/components/breadcrumbs'

const baseUrl = 'https://atharvanaik.me'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Case studies by Atharva Naik: NewsAI (multi-agent LangGraph platform), Chainvoice v2 and the ThruBox encrypted relay from Google Summer of Code 2026, and an internal RAG assistant at TCS.',
  keywords: [
    'AI engineering portfolio projects',
    'LangGraph project examples',
    'RAG project case studies',
    'FastAPI and Next.js projects',
    'multi-agent AI application examples',
    'LLM app architecture projects',
    'AI developer portfolio projects'
  ],
  openGraph: {
    title: 'Projects | Atharva Naik',
    description:
      'NewsAI, Chainvoice v2, ThruBox and more: what I built, my role, and verifiable results.',
    type: 'website',
    url: `${baseUrl}/projects`
  },
  alternates: {
    canonical: `${baseUrl}/projects`
  }
}

export default function ProjectsPage() {
  // CollectionPage schema for projects listing
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects',
    description: 'AI-powered projects and developer tools.',
    url: `${baseUrl}/projects`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${baseUrl}/projects/${project.id}`,
        name: project.name
      }))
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
            <Breadcrumbs items={[{ label: 'Projects', href: '/projects' }]} />
            <h1 className='title'>Projects</h1>
            <p className='mb-12 mt-3 text-muted-foreground'>
              Each card says what the problem was, what I did, and what shipped.
              Open a case study for the architecture and the decisions behind
              it.
            </p>

            <Projects projects={projects} />
          </div>
        </section>
      </PageTransition>
    </>
  )
}
