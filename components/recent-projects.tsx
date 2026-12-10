import Link from 'next/link'
import { projects } from '@/lib/data'
import Projects from '@/components/projects'

export default function RecentProjects() {
  return (
    <section id='work' className='scroll-mt-28 pb-24'>
      <div>
        <h2 className='title mb-3'>Selected Work</h2>
        <p className='mb-12 text-muted-foreground'>
          What I built, my role on it, and results you can check in the repo or
          the live app.
        </p>
        <Projects projects={projects.slice(0, 4)} compact />

        <Link
          href='/projects'
          className='mt-8 inline-flex items-center gap-2 text-muted-foreground underline decoration-1 underline-offset-2 transition-colors hover:text-foreground'
        >
          <span>View all projects &rarr;</span>
        </Link>
      </div>
    </section>
  )
}
