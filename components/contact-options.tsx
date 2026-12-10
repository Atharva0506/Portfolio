import Link from 'next/link'
import { FileText, Mail, MessageSquare } from 'lucide-react'
import { GitHubLogoIcon, LinkedInLogoIcon } from '@radix-ui/react-icons'

import { mailto, site } from '@/lib/site'

const cardClass =
  'group flex items-start gap-3 rounded-xl border border-zinc-200 bg-white/60 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-600'

/** Direct ways to reach me. `showForm` adds a link to the contact form. */
export default function ContactOptions({
  showForm = false
}: {
  showForm?: boolean
}) {
  return (
    <ul className='grid gap-3 sm:grid-cols-2'>
      <li>
        <a href={mailto} className={cardClass}>
          <Mail className='mt-0.5 h-5 w-5 shrink-0' aria-hidden />
          <span className='min-w-0'>
            <span className='block text-sm font-medium'>Email</span>
            <span className='block break-all text-sm text-muted-foreground group-hover:text-foreground'>
              {site.email}
            </span>
          </span>
        </a>
      </li>
      <li>
        <a
          href={site.links.linkedin}
          target='_blank'
          rel='noopener noreferrer'
          className={cardClass}
        >
          <LinkedInLogoIcon className='mt-0.5 h-5 w-5 shrink-0' aria-hidden />
          <span>
            <span className='block text-sm font-medium'>LinkedIn</span>
            <span className='block text-sm text-muted-foreground group-hover:text-foreground'>
              Message me or connect
            </span>
          </span>
        </a>
      </li>
      <li>
        <a
          href={site.resumeUrl}
          target='_blank'
          rel='noopener noreferrer'
          className={cardClass}
        >
          <FileText className='mt-0.5 h-5 w-5 shrink-0' aria-hidden />
          <span>
            <span className='block text-sm font-medium'>Résumé</span>
            <span className='block text-sm text-muted-foreground group-hover:text-foreground'>
              One-page PDF
            </span>
          </span>
        </a>
      </li>
      {showForm ? (
        <li>
          <Link href='/contact#message' className={cardClass}>
            <MessageSquare className='mt-0.5 h-5 w-5 shrink-0' aria-hidden />
            <span>
              <span className='block text-sm font-medium'>Contact form</span>
              <span className='block text-sm text-muted-foreground group-hover:text-foreground'>
                Tell me about your role or project
              </span>
            </span>
          </Link>
        </li>
      ) : (
        <li>
          <a
            href={site.links.github}
            target='_blank'
            rel='noopener noreferrer'
            className={cardClass}
          >
            <GitHubLogoIcon className='mt-0.5 h-5 w-5 shrink-0' aria-hidden />
            <span>
              <span className='block text-sm font-medium'>GitHub</span>
              <span className='block text-sm text-muted-foreground group-hover:text-foreground'>
                @Atharva0506
              </span>
            </span>
          </a>
        </li>
      )}
    </ul>
  )
}
