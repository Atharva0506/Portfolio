import Link from 'next/link'
import { ArrowRight, Check, ExternalLink, Lock } from 'lucide-react'
import { GitHubLogoIcon } from '@radix-ui/react-icons'

import { Project } from '@/lib/data'
import MouseGlowCard from '@/components/mouse-glow-card'
import ProjectImageCarousel from '@/components/project-image-carousel'
import { CarouselProvider } from '@/components/carousel-context'

const actionClass =
  'inline-flex items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800'

export default function Projects({
  projects,
  compact = false
}: {
  projects: Project[]
  /** Shorter cards for the home page: fewer outcomes */
  compact?: boolean
}) {
  return (
    <CarouselProvider interval={4000}>
      <ul className='grid grid-cols-1 gap-8 sm:grid-cols-2'>
        {projects.map((project, index) => {
          const caseStudyHref = `/projects/${project.id}`
          const outcomes = compact
            ? project.outcomes.slice(0, 2)
            : project.outcomes

          return (
            <li
              key={project.id}
              className='animate-fade-up opacity-0'
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <MouseGlowCard className='group h-full rounded-2xl border border-zinc-200/60 bg-white/50 transition-all duration-500 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/40 dark:border-zinc-800/60 dark:bg-zinc-900/30 dark:hover:border-zinc-700 dark:hover:shadow-zinc-900/50'>
                <article className='flex h-full flex-col'>
                  <Link
                    href={caseStudyHref}
                    className='relative block aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800/50'
                    aria-label={`${project.name} case study`}
                    tabIndex={-1}
                  >
                    <ProjectImageCarousel
                      images={project.images}
                      projectName={project.name}
                      priority={index < 2}
                    />
                    {project.video && (
                      <span className='absolute left-3 top-3 z-30 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur'>
                        ▶ Demo video
                      </span>
                    )}
                  </Link>

                  <div className='flex flex-grow flex-col p-5 sm:p-6'>
                    <div className='flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400'>
                      {project.badge && (
                        <span className='rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-400'>
                          {project.badge}
                        </span>
                      )}
                      <span>{project.period}</span>
                    </div>

                    <h3 className='mt-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100'>
                      <Link
                        href={caseStudyHref}
                        className='decoration-zinc-300 underline-offset-4 hover:underline dark:decoration-zinc-600'
                      >
                        {project.name}
                      </Link>
                    </h3>
                    <p className='text-sm text-zinc-500 dark:text-zinc-400'>
                      {project.tagline}
                    </p>

                    <p className='mt-3 text-xs text-zinc-600 dark:text-zinc-300'>
                      <span className='font-semibold'>Role:</span>{' '}
                      {project.role}
                    </p>

                    <p className='mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400'>
                      {project.description}
                    </p>

                    {outcomes.length > 0 && (
                      <ul className='mt-4 space-y-1.5'>
                        {outcomes.map(outcome => (
                          <li
                            key={outcome}
                            className='flex gap-2 text-sm text-zinc-700 dark:text-zinc-300'
                          >
                            <Check
                              className='mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400'
                              aria-hidden
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className='mt-5 flex flex-wrap gap-1.5'>
                      {project.techStack.map(tech => (
                        <span
                          key={tech}
                          className='inline-flex items-center rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium tracking-wide text-zinc-600 ring-1 ring-inset ring-zinc-500/10 dark:bg-zinc-800/80 dark:text-zinc-300 dark:ring-zinc-400/20'
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className='mt-auto flex flex-wrap items-center gap-2 pt-6'>
                      <Link
                        href={caseStudyHref}
                        className='inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300'
                      >
                        Case study
                        <ArrowRight className='h-3.5 w-3.5' aria-hidden />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={actionClass}
                          aria-label={`${project.name} live site (opens in a new tab)`}
                        >
                          <ExternalLink className='h-3.5 w-3.5' aria-hidden />
                          Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className={actionClass}
                          aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
                        >
                          <GitHubLogoIcon className='h-3.5 w-3.5' aria-hidden />
                          Code
                        </a>
                      )}
                      {project.privateNote && (
                        <span className='inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400'>
                          <Lock className='h-3.5 w-3.5' aria-hidden />
                          {project.privateNote}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </MouseGlowCard>
            </li>
          )
        })}
      </ul>
    </CarouselProvider>
  )
}
