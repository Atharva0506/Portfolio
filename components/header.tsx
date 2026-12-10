'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText, Mail, Menu, X } from 'lucide-react'

import { ThemeToggle } from './theme-toggle'
import { cn } from '@/lib/utils'
import { mailto, site } from '@/lib/site'

const navItems = [
  { href: '/projects', label: 'Projects', title: 'Case studies of my work' },
  { href: '/#experience', label: 'Experience', title: 'Where I have worked' },
  { href: '/posts', label: 'Blog', title: 'Read my posts' },
  {
    href: '/contributions',
    label: 'Open Source',
    title: 'My open-source pull requests'
  },
  { href: '/contact', label: 'Contact', title: 'Get in touch' }
]

function isActive(pathname: string, href: string) {
  if (href.startsWith('/#')) return false
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close the mobile menu on navigation and on Escape
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-zinc-200/80 py-3 backdrop-blur-sm dark:border-zinc-800/60 sm:py-5',
        open ? 'bg-background shadow-lg' : 'bg-background/80'
      )}
    >
      <nav
        aria-label='Main navigation'
        className='container flex max-w-3xl items-center justify-between gap-2'
      >
        <Link
          href='/'
          aria-label='Atharva Naik, home'
          title='Home'
          className='font-serif text-xl font-bold sm:text-2xl'
        >
          AN
        </Link>

        <ul className='hidden flex-1 items-center justify-center gap-6 text-sm font-light text-muted-foreground md:flex'>
          {navItems.map(item => {
            const active = isActive(pathname, item.href)
            return (
              <li
                key={item.href}
                className='group transition-colors hover:text-foreground'
              >
                <Link
                  href={item.href}
                  title={item.title}
                  aria-current={active ? 'page' : undefined}
                  className={cn('relative pb-1', active && 'text-foreground')}
                >
                  {item.label}
                  <span
                    className={cn(
                      'absolute bottom-0 left-0 h-px bg-foreground transition-all duration-300 group-hover:w-full',
                      active ? 'w-full' : 'w-0'
                    )}
                  />
                </Link>
              </li>
            )
          })}
        </ul>

        <div className='flex items-center gap-2'>
          <a
            href={site.resumeUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1.5 rounded-md border border-zinc-300 px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'
            aria-label='Résumé (PDF, opens in a new tab)'
          >
            <FileText className='h-3.5 w-3.5' aria-hidden />
            Résumé
          </a>
          <ThemeToggle />
          <button
            type='button'
            className='inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800 md:hidden'
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls='mobile-menu'
            onClick={() => setOpen(v => !v)}
          >
            {open ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id='mobile-menu'
          className='container mt-3 max-w-3xl border-t border-zinc-200 pt-2 dark:border-zinc-800 md:hidden'
        >
          <ul className='flex flex-col py-1 text-base'>
            {navItems.map(item => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'block rounded-md px-2 py-2.5 text-muted-foreground hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-800',
                      active && 'font-medium text-foreground'
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
            <li>
              <a
                href={mailto}
                className='mt-1 flex items-center gap-2 rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:bg-zinc-100 hover:text-foreground dark:hover:bg-zinc-800'
              >
                <Mail className='h-4 w-4' aria-hidden />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
