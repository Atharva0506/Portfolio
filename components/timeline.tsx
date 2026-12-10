'use client'

import React, { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  GraduationCap,
  Briefcase,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

import { site } from '@/lib/site'

type AccentColor = 'emerald' | 'amber' | 'violet' | 'blue'

// Sorted by start date, newest first (descending)
const aossieLogo = (
  <Image
    src='/images/logos/aossie.png'
    alt='AOSSIE logo'
    width={28}
    height={28}
    className='object-contain'
  />
)

const timelineData = [
  {
    id: 1,
    title: 'Open-Source Maintainer & Mentor',
    company: 'AOSSIE (volunteer)',
    date: 'Nov 2026 – Present',
    icon: aossieLogo,
    accent: 'emerald' as AccentColor,
    description:
      'After GSoC I stayed on as a volunteer maintainer of ThruBox-Server, ThruBox-Client and IndexedDB-Import-Export, and as a project mentor: reviewing PRs, running the npm and GHCR release pipelines, and guiding new contributors.',
    links: [
      {
        label: 'ThruBox',
        url: 'https://github.com/AOSSIE-Org/ThruBox-Server'
      }
    ]
  },
  {
    id: 2,
    title: "Google Summer of Code '26: Completed",
    company: 'AOSSIE / Stability Nexus',
    date: 'May 2026 – Nov 2026',
    icon: aossieLogo,
    accent: 'emerald' as AccentColor,
    description:
      'Large project (22 weeks): rebuilt Chainvoice’s privacy layer with in-browser ECIES encryption and an on-chain hash, built the ThruBox relay in Go, and shipped Chainvoice v2.0.0 to Base and Polygon mainnet. 135 merged PRs and 67 reviews across 4 repositories; passed both evaluations.',
    links: [
      { label: 'Project page', url: site.gsoc.projectUrl },
      { label: 'Final report', url: site.gsoc.reportUrl },
      { label: 'Blog post', url: `/posts/${site.gsoc.postSlug}` }
    ]
  },
  {
    id: 4,
    title: 'Backend & AI Engineer',
    company: 'Tata Consultancy Services',
    date: 'May 2025 – Nov 2025',
    icon: <Building2 className='h-5 w-5 text-[#F59E0B]' />,
    accent: 'amber' as AccentColor,
    description:
      'Project lead of a 20-member team building an internal AI coding assistant used daily by 300+ engineers. Designed the RAG pipeline (chunking, embeddings, ChromaDB, multi-model fallback, SSE streaming) and owned the backend and its AWS deployment.',
    links: [{ label: 'Case study', url: '/projects/vscode-ai-assistant' }]
  },
  {
    id: 3,
    title: 'MCA',
    company: 'Savitribai Phule Pune University',
    date: '2024 – 2026',
    icon: <GraduationCap className='h-5 w-5 text-[#8B5CF6]' />,
    accent: 'violet' as AccentColor,
    description: 'Master of Computer Applications, completed July 2026.'
  },
  {
    id: 5,
    title: 'Backend Engineer',
    company: 'Perfect Engineering',
    date: 'Dec 2023 – May 2025',
    icon: <Briefcase className='h-5 w-5 text-[#F59E0B]' />,
    accent: 'amber' as AccentColor,
    description:
      'Built inventory, invoicing and payment-tracking REST APIs (FastAPI, Node.js, PostgreSQL, MySQL), a computer-vision quality inspection system (OpenCV), and ML demand forecasting for an industrial manufacturer.'
  },
  {
    id: 6,
    title: 'BCA',
    company: 'MMCC Pune',
    date: '2021 – 2024',
    icon: <GraduationCap className='h-5 w-5 text-[#3B82F6]' />,
    accent: 'blue' as AccentColor,
    description: 'Bachelor of Computer Applications, CGPA 9.49 / 10.'
  }
]

const colorMap = {
  emerald: {
    bg: 'bg-[#10B981]/15',
    text: 'text-[#10B981]',
    hex: '#10B981',
    hoverDark:
      'dark:hover:border-[#10B981]/40 dark:hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]',
    hoverLight:
      'hover:border-[#10B981]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]'
  },
  amber: {
    bg: 'bg-[#F59E0B]/15',
    text: 'text-[#F59E0B]',
    hex: '#F59E0B',
    hoverDark:
      'dark:hover:border-[#F59E0B]/40 dark:hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]',
    hoverLight:
      'hover:border-[#F59E0B]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]'
  },
  violet: {
    bg: 'bg-[#8B5CF6]/15',
    text: 'text-[#8B5CF6]',
    hex: '#8B5CF6',
    hoverDark:
      'dark:hover:border-[#8B5CF6]/40 dark:hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]',
    hoverLight:
      'hover:border-[#8B5CF6]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]'
  },
  blue: {
    bg: 'bg-[#3B82F6]/15',
    text: 'text-[#3B82F6]',
    hex: '#3B82F6',
    hoverDark:
      'dark:hover:border-[#3B82F6]/40 dark:hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]',
    hoverLight:
      'hover:border-[#3B82F6]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]'
  }
}

// Easing function for smooth manual animation
const easeInOutQuad = (t: number) =>
  t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeftState, setScrollLeftState] = useState(0)
  const [activeCardIndex, setActiveCardIndex] = useState(0)
  const [showTooltip, setShowTooltip] = useState(false)
  const [cardHeight, setCardHeight] = useState<number | 'auto'>('auto')

  // Smooth custom scroll animation function
  const animateScroll = useCallback(
    (targetLeft: number, duration: number, callback?: () => void) => {
      const el = scrollRef.current
      if (!el) return

      const startLeft = el.scrollLeft
      const distance = targetLeft - startLeft
      let startTime: number | null = null

      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        const easeProgress = easeInOutQuad(progress)

        el.scrollLeft = startLeft + distance * easeProgress

        if (progress < 1) {
          requestAnimationFrame(step)
        } else {
          if (callback) callback()
        }
      }

      requestAnimationFrame(step)
    },
    []
  )

  // 4. EQUAL CARD HEIGHTS (with debounce)
  useEffect(() => {
    let timeoutId: NodeJS.Timeout
    const calculateHeights = () => {
      if (!scrollRef.current) return
      const cards = scrollRef.current.querySelectorAll('article')
      let max = 0

      // Reset first to get natural heights
      cards.forEach(card => {
        card.style.height = 'auto'
      })

      cards.forEach(card => {
        if (card.scrollHeight > max) {
          max = card.scrollHeight
        }
      })
      setCardHeight(max)
    }

    const handleResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(calculateHeights, 150)
    }

    calculateHeights()
    window.addEventListener('resize', handleResize)

    // Slight delay to ensure content is fully painted
    setTimeout(calculateHeights, 100)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timeoutId)
    }
  }, [])

  // 1. AUTO-SCROLL HINT on page load
  useEffect(() => {
    const section = sectionRef.current
    if (!section || !scrollRef.current) return

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          if (sessionStorage.getItem('timeline-hint-played')) return
          sessionStorage.setItem('timeline-hint-played', 'true')

          const el = scrollRef.current
          if (!el) return

          // 7. DRAG TOOLTIP
          setShowTooltip(true)

          // CSS transitions for the hint
          setTimeout(() => {
            el.style.scrollBehavior = 'smooth'
            el.scrollLeft = 120

            setTimeout(() => {
              el.scrollLeft = 0

              // Remove smooth behavior so native wheel/drag isn't lagged
              setTimeout(() => {
                el.style.scrollBehavior = 'auto'
              }, 400)
            }, 600 + 200) // 600ms scroll + 200ms pause
          }, 1000)
        }
      },
      { threshold: 0.5 }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [animateScroll])

  // 1 & 6. ACTIVE TICK ON SCROLL
  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return
    const el = scrollRef.current
    const cards = el.querySelectorAll('article')

    // Determine the active card based on which card's left edge is closest to the container's left padding
    const containerLeft = el.getBoundingClientRect().left
    const offset = containerLeft + 60 // Roughly accounts for the 48px/24px padding-left on the container

    let closestIndex = 0
    let minDistance = Infinity

    cards.forEach((card, index) => {
      const cardLeft = card.getBoundingClientRect().left
      const distance = Math.abs(cardLeft - offset)
      if (distance < minDistance) {
        minDistance = distance
        closestIndex = index
      }
    })

    setActiveCardIndex(closestIndex)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    el.addEventListener('scroll', handleScroll, { passive: true })
    // Initial check to set the first active card correctly
    setTimeout(handleScroll, 100)

    return () => el.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeftState(scrollRef.current.scrollLeft)
  }

  const handleMouseLeave = () => setIsDragging(false)
  const handleMouseUp = () => setIsDragging(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 2
    scrollRef.current.scrollLeft = scrollLeftState - walk
  }

  // 3. DOT NAVIGATION FIX (Precise scroll)
  const scrollToCard = (index: number) => {
    const el = scrollRef.current
    if (!el) return

    const cards = el.querySelectorAll('article')
    if (cards[index] && cards[0]) {
      const firstCard = cards[0] as HTMLElement
      const targetCard = cards[index] as HTMLElement

      const paddingLeft = firstCard.offsetLeft
      const targetLeft = targetCard.offsetLeft - paddingLeft

      el.scrollTo({ left: targetLeft, behavior: 'smooth' })
    }
  }

  const activeColorHex = colorMap[timelineData[activeCardIndex].accent].hex
  const currentActiveYear =
    timelineData[activeCardIndex].date.match(/\d{4}/)?.[0] || '2023'

  return (
    <section
      ref={sectionRef}
      id='experience'
      className='relative w-full select-none scroll-mt-20 border-y border-black/5 bg-[#F5F4F0] py-24 dark:border-white/5 dark:bg-[#080808]'
    >
      <style>{`
        @keyframes tooltip-slide {
          0% { transform: translateX(20px); opacity: 0; }
          10% { transform: translateX(0); opacity: 1; }
          80% { transform: translateX(0); opacity: 1; }
          100% { transform: translateX(-10px); opacity: 0; }
        }
        .animate-tooltip {
          animation: tooltip-slide 2.5s ease-in-out forwards;
        }
      `}</style>

      <div className='relative mb-12 flex w-full items-end justify-between'>
        <h2 className='title m-0 text-left'>Experience</h2>

        {/* 4 & 7. SMOOTH COUNTER TRANSITION & NAVIGATOR ARROWS */}
        <div className='flex items-center gap-4'>
          <div className='hidden items-center gap-2 md:flex'>
            <button
              onClick={() => scrollToCard(Math.max(0, activeCardIndex - 1))}
              className='flex h-8 w-8 items-center justify-center rounded-full border border-black/10 transition-colors hover:bg-black/5 disabled:opacity-30 dark:border-white/10 dark:hover:bg-white/5'
              aria-label='Previous card'
              disabled={activeCardIndex === 0}
            >
              <ChevronLeft className='h-4 w-4 opacity-70' />
            </button>
            <button
              onClick={() =>
                scrollToCard(
                  Math.min(timelineData.length - 1, activeCardIndex + 1)
                )
              }
              className='flex h-8 w-8 items-center justify-center rounded-full border border-black/10 transition-colors hover:bg-black/5 disabled:opacity-30 dark:border-white/10 dark:hover:bg-white/5'
              aria-label='Next card'
              disabled={activeCardIndex === timelineData.length - 1}
            >
              <ChevronRight className='h-4 w-4 opacity-70' />
            </button>
          </div>
          <div className='flex h-6 items-center overflow-hidden font-mono text-sm tracking-widest text-zinc-400 dark:text-zinc-500'>
            <AnimatePresence mode='popLayout'>
              <motion.span
                key={activeCardIndex}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className='inline-block'
              >
                0{activeCardIndex + 1}
              </motion.span>
            </AnimatePresence>
            <span className='mx-1'>/</span>
            <span>0{timelineData.length}</span>
          </div>
        </div>

        {/* 7. DRAG TOOLTIP */}
        {showTooltip && (
          <div className='animate-tooltip pointer-events-none absolute right-32 top-0 z-50 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-xl dark:bg-white dark:text-zinc-900'>
            ← drag
          </div>
        )}
      </div>

      {/* Edge fade mask on container */}
      <div
        className='relative w-full'
        style={{
          maskImage:
            'linear-gradient(to right, black calc(100% - 80px), transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, black calc(100% - 80px), transparent 100%)'
        }}
      >
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`flex w-full snap-x snap-mandatory items-start gap-6 overflow-x-auto px-4 pb-12 pt-12 [-ms-overflow-style:none] [scrollbar-width:none] md:px-12 [&::-webkit-scrollbar]:hidden ${isDragging ? 'cursor-grabbing snap-none' : 'cursor-grab'}`}
        >
          {timelineData.map((item, index) => {
            // 1. YEAR LABEL FIX: Extract year dynamically
            const yearLabel = item.date.match(/\d{4}/)?.[0] || '2023'

            return (
              <motion.article
                key={item.id}
                data-index={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: 'easeOut'
                }}
                style={{ height: cardHeight !== 'auto' ? cardHeight : 'auto' }}
                className={`group relative flex w-[85vw] shrink-0 snap-start flex-col justify-start rounded-[20px] border border-[rgba(0,0,0,0.08)] bg-[#FFFFFF] p-6 transition-all duration-500 dark:border-[rgba(255,255,255,0.08)] dark:bg-[#111111] sm:w-[420px] ${colorMap[item.accent].hoverLight} ${colorMap[item.accent].hoverDark} `}
              >
                {/* Year Anchor */}
                <div className='pointer-events-none absolute -top-12 left-2 select-none text-4xl font-bold tracking-tighter text-black/5 dark:text-white/5'>
                  {yearLabel}
                </div>

                <div>
                  <div className='mb-8 flex items-start justify-between'>
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${colorMap[item.accent].bg}`}
                    >
                      {item.icon}
                    </div>

                    <span className='ml-4 inline-flex shrink-0 items-center rounded-full bg-[rgba(0,0,0,0.05)] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-tight text-zinc-600 dark:bg-[rgba(255,255,255,0.06)] dark:text-zinc-300'>
                      {item.date}
                    </span>
                  </div>

                  <div className='space-y-1'>
                    <p className='text-[13px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400'>
                      {item.company}
                    </p>
                    <h3 className='font-serif text-[26px] italic tracking-tight text-zinc-900 dark:text-zinc-100'>
                      {item.title}
                    </h3>
                    <p className='pt-4 text-[14px] leading-[1.7] text-zinc-600 dark:text-zinc-400'>
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Interactive Links Area - Pushed to bottom using mt-auto */}
                {item.links && item.links.length > 0 && (
                  <div className='mt-auto flex flex-wrap gap-2 pt-8'>
                    {item.links.map((link, i) => (
                      <Link
                        key={i}
                        href={link.url}
                        {...(link.url.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className='inline-flex items-center rounded-lg border border-[rgba(0,0,0,0.08)] bg-transparent px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-[rgba(0,0,0,0.03)] dark:border-[rgba(255,255,255,0.08)] dark:text-zinc-400 dark:hover:bg-[rgba(255,255,255,0.03)]'
                      >
                        <svg
                          className='mr-1.5 h-3.5 w-3.5 shrink-0 opacity-70'
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='2.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        >
                          <path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'></path>
                          <polyline points='15 3 21 3 21 9'></polyline>
                          <line x1='10' y1='14' x2='21' y2='3'></line>
                        </svg>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>

      <div className='mx-auto mt-2 max-w-4xl'>
        {/* 2 & 5. DEDUPLICATE TIMELINE AXIS & SLEEK NAVIGATOR */}
        <div className='relative flex w-full items-start justify-between pb-8'>
          {/* Hairline connecting ticks */}
          <div className='absolute left-0 right-0 top-[14px] h-[1px] bg-black/10 dark:bg-white/10' />

          {timelineData.map((item, index) => {
            const isActive = index === activeCardIndex
            const yearLabel = item.date.match(/\d{4}/)?.[0] || '2023'

            // 2. Map one tick per card, but label year only when it changes
            const prevYearLabel =
              index > 0
                ? timelineData[index - 1].date.match(/\d{4}/)?.[0] || '2023'
                : null
            const showYear = index === 0 || yearLabel !== prevYearLabel
            const isYearActive = currentActiveYear === yearLabel

            return (
              <button
                key={`tick-${item.id}`}
                onClick={() => scrollToCard(index)}
                className='group relative flex flex-col items-center focus:outline-none'
                aria-label={`Scroll to card ${index + 1}`}
              >
                {/* TICK */}
                <div
                  className={`z-10 w-[2px] transition-all duration-300 ease-out`}
                  style={{
                    backgroundColor: isActive
                      ? activeColorHex
                      : 'var(--fallback-bg, rgba(150,150,150,0.3))',
                    height: isActive ? '36px' : '28px',
                    // Vertically center the tick on the 14px hairline.
                    // If it's 28px tall, top should be 0. If it's 36px tall, top should be -4px.
                    transform: isActive ? 'translateY(-4px)' : 'translateY(0)'
                  }}
                />
                {/* 6. TICK LABEL ALIGNMENT */}
                {showYear && (
                  <span
                    className={`absolute top-10 mt-1 whitespace-nowrap font-mono text-[11px] transition-colors duration-300 ${isYearActive ? 'font-bold' : 'text-zinc-500 opacity-35'}`}
                    style={{
                      color: isYearActive ? colorMap[item.accent].hex : ''
                    }}
                  >
                    {yearLabel}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
