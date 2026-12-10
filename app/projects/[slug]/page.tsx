import Link from 'next/link'
import Image from 'next/image'
import { Metadata } from 'next'
import { Check, Clock, ExternalLink, Lock } from 'lucide-react'
import { GitHubLogoIcon } from '@radix-ui/react-icons'

import { formatDate } from '@/lib/utils'
import MDXContent from '@/components/mdx-content'
import { ArrowLeftIcon } from '@radix-ui/react-icons'
import { getProjectBySlug, getProjects } from '@/lib/projects'
import { notFound } from 'next/navigation'
import PageTransition from '@/components/page-transition'
import Breadcrumbs from '@/components/breadcrumbs'
import RelatedProjects from '@/components/related-projects'
import ProjectVideo from '@/components/project-video'
import { projects as projectCards } from '@/lib/data'

const baseUrl = 'https://atharvanaik.me'

export async function generateStaticParams() {
  const projects = await getProjects()
  const slugs = projects.map(project => ({ slug: project.slug }))

  return slugs
}

export async function generateMetadata({
  params
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug)

  if (!project) {
    return {
      title: 'Project Not Found'
    }
  }

  const { title, summary, author, keywords } = project.metadata
  const image =
    project.metadata.image ||
    projectCards.find(p => p.id === params.slug)?.images[0]

  return {
    title: title,
    description: summary,
    keywords: keywords,
    authors: [{ name: author || 'Atharva Naik' }],
    openGraph: {
      title: title,
      description: summary,
      type: 'article',
      url: `${baseUrl}/projects/${params.slug}`,
      images: image
        ? [
            {
              url: image.startsWith('http') ? image : `${baseUrl}${image}`,
              width: 1200,
              height: 630,
              alt: title
            }
          ]
        : undefined
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: summary,
      images: image
        ? [image.startsWith('http') ? image : `${baseUrl}${image}`]
        : undefined
    },
    alternates: {
      canonical: `${baseUrl}/projects/${params.slug}`
    }
  }
}

export default async function Project({
  params
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const project = await getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const { metadata, content } = project
  const {
    title,
    author,
    publishedAt,
    summary,
    keywords,
    techStack,
    readingTime,
    relatedProjects
  } = metadata
  const card = projectCards.find(p => p.id === slug)
  const image = metadata.image || card?.images[0]

  // Get related projects data
  const allProjects = await getProjects()
  const relatedProjectsData = relatedProjects
    ? allProjects.filter(p => relatedProjects.includes(p.slug))
    : allProjects.filter(p => p.slug !== slug).slice(0, 2)

  // JSON-LD structured data for project (SoftwareApplication schema)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: title,
    description: summary,
    keywords: keywords?.join(', '),
    image: image
      ? image.startsWith('http')
        ? image
        : `${baseUrl}${image}`
      : undefined,
    author: {
      '@type': 'Person',
      name: author || 'Atharva Naik',
      url: baseUrl
    },
    datePublished: publishedAt,
    url: `${baseUrl}/projects/${slug}`,
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web'
  }

  // JSON-LD structured data for Breadcrumbs
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projects',
        item: `${baseUrl}/projects`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: `${baseUrl}/projects/${slug}`
      }
    ]
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageTransition>
        <section className='pb-24 pt-24 md:pt-32'>
          <div className='container max-w-3xl'>
            <Breadcrumbs
              items={[
                { label: 'Projects', href: '/projects' },
                { label: title || 'Project', href: `/projects/${slug}` }
              ]}
            />

            <Link
              href='/projects'
              className='mb-8 inline-flex items-center gap-2 text-sm font-light text-muted-foreground transition-colors hover:text-foreground'
            >
              <ArrowLeftIcon className='h-5 w-5' />
              <span>Back to projects</span>
            </Link>

            {card?.video ? (
              <ProjectVideo {...card.video} className='mb-8' />
            ) : (
              image && (
                <div className='relative mb-8 aspect-video w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800'>
                  <Image
                    src={image}
                    alt={`${title}: project cover`}
                    className='object-cover'
                    sizes='(max-width: 768px) 100vw, 768px'
                    fill
                    priority
                  />
                </div>
              )
            )}

            <header>
              <h1 className='title'>{title}</h1>
              <div className='mt-3 flex items-center gap-3 text-xs text-muted-foreground'>
                <span>{author}</span>
                <span>/</span>
                <span>{formatDate(publishedAt ?? '')}</span>
                {readingTime && (
                  <>
                    <span>/</span>
                    <span className='inline-flex items-center gap-1'>
                      <Clock className='h-3 w-3' />
                      {readingTime} min read
                    </span>
                  </>
                )}
              </div>
              {techStack && techStack.length > 0 && (
                <div className='mt-4 flex flex-wrap gap-2'>
                  {techStack.map(tech => (
                    <span
                      key={tech}
                      className='inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-600 ring-1 ring-inset ring-zinc-500/10 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-400/20'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </header>

            {card && (
              <aside
                aria-label='Project at a glance'
                className='mt-10 rounded-xl border border-zinc-200 bg-zinc-50/60 p-5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6'
              >
                <dl className='grid gap-4 text-sm sm:grid-cols-2'>
                  <div>
                    <dt className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                      My role
                    </dt>
                    <dd className='mt-1 text-foreground'>{card.role}</dd>
                  </div>
                  <div>
                    <dt className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                      When
                    </dt>
                    <dd className='mt-1 text-foreground'>{card.period}</dd>
                  </div>
                </dl>

                <h2 className='mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
                  Outcomes
                </h2>
                <ul className='mt-2 space-y-1.5'>
                  {card.outcomes.map(outcome => (
                    <li
                      key={outcome}
                      className='flex gap-2 text-sm text-foreground'
                    >
                      <Check
                        className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400'
                        aria-hidden
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className='mt-6 flex flex-wrap gap-2'>
                  {card.liveUrl && (
                    <a
                      href={card.liveUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300'
                    >
                      <ExternalLink className='h-3.5 w-3.5' aria-hidden />
                      Open the live app
                    </a>
                  )}
                  {card.githubUrl && (
                    <a
                      href={card.githubUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex items-center gap-1.5 rounded-md border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800'
                    >
                      <GitHubLogoIcon className='h-3.5 w-3.5' aria-hidden />
                      Source code
                    </a>
                  )}
                  {card.privateNote && (
                    <span className='inline-flex items-center gap-1.5 text-xs text-muted-foreground'>
                      <Lock className='h-3.5 w-3.5' aria-hidden />
                      {card.privateNote}
                    </span>
                  )}
                </div>
              </aside>
            )}

            <main className='prose mt-12 dark:prose-invert'>
              <MDXContent source={content} />
            </main>

            <RelatedProjects projects={relatedProjectsData} />
          </div>
        </section>
      </PageTransition>
    </>
  )
}
