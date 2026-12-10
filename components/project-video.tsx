'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

import type { ProjectVideo as ProjectVideoData } from '@/lib/data'
import { cn } from '@/lib/utils'

type Props = ProjectVideoData & { className?: string }

/**
 * Poster card that turns into a native video player on click.
 * Only the poster loads up front; the film streams once someone presses play.
 * On mouse hover it plays the short silent preview loop, if there is one.
 */
export default function ProjectVideo({
  src,
  poster,
  preview,
  captions,
  duration,
  title,
  className
}: Props) {
  const [playing, setPlaying] = useState(false)
  const [previewing, setPreviewing] = useState(false)
  const previewRef = useRef<HTMLVideoElement>(null)

  const startPreview = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !previewRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    previewRef.current.currentTime = 0
    previewRef.current
      .play()
      .then(() => setPreviewing(true))
      .catch(() => {})
  }

  const stopPreview = () => {
    previewRef.current?.pause()
    setPreviewing(false)
  }

  return (
    <figure
      className={cn(
        'not-prose overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 shadow-lg dark:border-zinc-800',
        className
      )}
    >
      <div className='relative aspect-video w-full'>
        {playing ? (
          <video
            className='absolute inset-0 h-full w-full'
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload='auto'
          >
            {captions && (
              <track
                kind='captions'
                src={captions}
                srcLang='en'
                label='English'
                default
              />
            )}
            Your browser does not support embedded video.{' '}
            <a href={src}>Download the video</a>.
          </video>
        ) : (
          <button
            type='button'
            onClick={() => {
              stopPreview()
              setPlaying(true)
            }}
            onPointerEnter={startPreview}
            onPointerLeave={stopPreview}
            aria-label={`Play ${title}${duration ? ` (${duration})` : ''}`}
            className='group absolute inset-0 block h-full w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-emerald-400'
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={poster}
              alt={`${title}: video thumbnail`}
              width={1280}
              height={720}
              loading='lazy'
              decoding='async'
              className='absolute inset-0 h-full w-full object-cover'
            />
            {preview && (
              <video
                ref={previewRef}
                src={preview}
                muted
                loop
                playsInline
                preload='none'
                aria-hidden
                tabIndex={-1}
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
                  previewing ? 'opacity-100' : 'opacity-0'
                )}
              />
            )}
            <span className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />
            <span className='absolute bottom-4 left-4 flex items-center gap-3 rounded-full border border-white/10 bg-black/60 py-1.5 pl-1.5 pr-4 backdrop-blur-md transition-colors group-hover:border-emerald-400/50'>
              <span className='flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition-transform group-hover:scale-110'>
                <Play className='ml-0.5 h-4 w-4 fill-current' aria-hidden />
              </span>
              <span className='text-sm font-medium text-white'>
                Watch the demo
              </span>
              {duration && (
                <span className='font-mono text-xs text-white/60'>
                  {duration}
                </span>
              )}
            </span>
          </button>
        )}
      </div>
      <figcaption className='flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-zinc-950 px-4 py-2 text-xs text-zinc-400'>
        <span>
          {title}
          {captions ? ' · English captions' : ''}
        </span>
        <a
          href={src}
          className='underline underline-offset-2 hover:text-zinc-200'
          download
        >
          Download MP4
        </a>
      </figcaption>
    </figure>
  )
}
