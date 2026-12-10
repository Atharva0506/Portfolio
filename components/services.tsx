import Link from 'next/link'
import { Bot, Rocket, Server } from 'lucide-react'

const services = [
  {
    icon: Bot,
    title: 'AI features and agents',
    body: 'RAG over your documents, multi-step agents with LangGraph, streaming chat, and the reliability work that keeps them useful: timeouts, fallbacks between models, usage limits and evaluation with real users.',
    proof: { label: 'NewsAI', href: '/projects/news-app' }
  },
  {
    icon: Server,
    title: 'Backends and APIs',
    body: 'FastAPI, Node.js and Go services with PostgreSQL, Redis, auth and payments. Designed to be tested, monitored and handed over.',
    proof: { label: 'ThruBox', href: '/projects/thrubox' }
  },
  {
    icon: Rocket,
    title: 'Shipping and DevOps',
    body: 'Docker, GitHub Actions and Jenkins pipelines, PR preview environments, and npm or container release automation with provenance.',
    proof: { label: 'Chainvoice', href: '/projects/chainvoice' }
  }
]

export default function Services() {
  return (
    <section className='pb-24'>
      <h2 className='title mb-3'>How I Can Help</h2>
      <p className='mb-10 text-muted-foreground'>
        For teams hiring and for freelance projects, this is the work I do best.
      </p>
      <ul className='grid gap-4 md:grid-cols-3'>
        {services.map(({ icon: Icon, title, body, proof }) => (
          <li
            key={title}
            className='flex flex-col rounded-xl border border-zinc-200 bg-white/60 p-5 dark:border-zinc-800 dark:bg-zinc-900/40'
          >
            <Icon
              className='h-5 w-5 text-emerald-600 dark:text-emerald-400'
              aria-hidden
            />
            <h3 className='mt-3 font-semibold'>{title}</h3>
            <p className='mt-2 text-sm leading-relaxed text-muted-foreground'>
              {body}
            </p>
            <Link
              href={proof.href}
              className='mt-auto pt-4 text-xs font-medium text-foreground underline decoration-zinc-300 underline-offset-4 hover:decoration-foreground dark:decoration-zinc-600'
            >
              Example: {proof.label} &rarr;
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
