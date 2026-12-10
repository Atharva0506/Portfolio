import Link from 'next/link'
import { ArrowDown, Download, Mail, Terminal } from 'lucide-react'

import TypingAnimation from '@/components/typing-animation'
import HeroTerminal from '@/components/hero-terminal'
import { site } from '@/lib/site'

const UBUNTU_PORTFOLIO_URL = 'https://ubuntu.atharvanaik.me/'

const subtitlePhrases = [
  'Completed Google Summer of Code 2026',
  'Multi-agent LLM pipelines with LangGraph',
  'FastAPI backends with SSE streaming',
  'An encrypted relay server in Go',
  'RAG systems used by 300+ engineers'
]

const highlights = [
  {
    label: "Google Summer of Code '26: completed",
    href: `/posts/${site.gsoc.postSlug}`
  },
  {
    label: 'TCS: AI assistant for 300+ engineers',
    href: '/projects/vscode-ai-assistant'
  },
  { label: 'NewsAI: live, built solo', href: '/projects/news-app' }
]

export default function Intro() {
  return (
    <section className='flex flex-col-reverse items-start gap-x-10 gap-y-4 pb-24 md:flex-row md:items-center'>
      <div className='mt-2 min-w-0 flex-1 md:mt-0'>
        <div
          className='mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-700 shadow-sm backdrop-blur-md transition-colors duration-300 hover:border-green-500/50 hover:bg-green-500/20 dark:text-green-400'
          role='status'
        >
          <span className='relative flex h-2 w-2' aria-hidden='true'>
            <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75'></span>
            <span className='relative inline-flex h-2 w-2 rounded-full bg-green-500'></span>
          </span>
          Available now: full-time roles &amp; freelance projects
        </div>

        <h1 className='title animate-fade-up bg-gradient-to-r from-zinc-900 to-zinc-500 bg-clip-text text-transparent no-underline dark:from-zinc-100 dark:to-zinc-500'>
          Atharva Naik
        </h1>
        <p className='mt-2 text-lg font-medium text-foreground sm:text-xl'>
          Backend &amp; AI Engineer. I build LLM products, the APIs behind them
          and the infrastructure they run on.
        </p>

        <p className='mt-3 min-h-14 text-base font-medium text-muted-foreground sm:min-h-7'>
          <TypingAnimation
            phrases={subtitlePhrases}
            typingSpeed={70}
            deletingSpeed={35}
            pauseDuration={3500}
          />
        </p>

        <p className='mt-4 font-light leading-relaxed text-muted-foreground'>
          Two years of full-time engineering with Python, FastAPI, LangGraph and
          Go. At TCS I led the team behind an internal RAG assistant used daily
          by 300+ engineers. In{' '}
          <strong className='font-medium text-foreground'>
            Google Summer of Code 2026
          </strong>{' '}
          I rebuilt Chainvoice&apos;s privacy layer and shipped it to mainnet.
          On my own, I built and run NewsAI, a live multi-agent news platform.
        </p>

        <ul className='mt-5 flex flex-wrap gap-2 text-xs'>
          {highlights.map(item => (
            <li key={item.label}>
              <Link
                href={item.href}
                className='inline-flex items-center rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white'
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className='inline-flex items-center px-1 text-muted-foreground'>
            📍 {site.location} · open to remote
          </li>
        </ul>

        <div className='mt-8 flex flex-wrap items-center gap-3'>
          <Link
            href='/contact'
            className='group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-zinc-900/20 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 active:scale-[0.98] dark:bg-zinc-50 dark:text-zinc-900 dark:hover:shadow-zinc-50/10 dark:focus:ring-zinc-100 dark:focus:ring-offset-black'
          >
            <span className='absolute inset-0 translate-x-[-200%] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-[200%] dark:via-black/10' />
            <Mail className='relative h-4 w-4' aria-hidden />
            <span className='relative'>Get in touch</span>
          </Link>
          <a
            href={site.resumeUrl}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Open my résumé (PDF, opens in a new tab)'
            className='inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200/80 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-zinc-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 active:scale-[0.98] dark:border-zinc-700/80 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 dark:focus:ring-zinc-600 dark:focus:ring-offset-black'
          >
            <Download className='h-4 w-4' aria-hidden />
            Résumé (PDF)
          </a>
          <Link
            href='#work'
            className='inline-flex items-center gap-1.5 px-2 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
          >
            <ArrowDown className='h-4 w-4' aria-hidden />
            See my work
          </Link>
        </div>

        <p className='mt-5 text-xs text-muted-foreground'>
          <Terminal className='mr-1 inline h-3.5 w-3.5' aria-hidden />
          Prefer something playful? Try my{' '}
          <a
            href={UBUNTU_PORTFOLIO_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='underline underline-offset-2 hover:text-foreground'
          >
            Ubuntu-style portfolio
          </a>
          .
        </p>
      </div>

      {/* Hero Terminal */}
      <div className='relative mt-12 hidden justify-center sm:flex md:mt-0 md:justify-end'>
        {/* Soft glow behind the terminal */}
        <div className='absolute -inset-4 rounded-full bg-gradient-to-br from-zinc-200 via-zinc-100 to-zinc-300 opacity-50 blur-2xl transition-opacity duration-500 hover:opacity-75 dark:from-zinc-800 dark:via-zinc-900 dark:to-zinc-800' />

        <div className='relative z-10'>
          <HeroTerminal />
        </div>
      </div>
    </section>
  )
}
