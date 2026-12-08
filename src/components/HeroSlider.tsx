'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Slide } from '@/lib/types'

const INTERVAL = 6500

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const count = slides.length

  const go = useCallback((i: number) => setIndex((i + count) % count), [count])

  useEffect(() => {
    if (paused || count < 2) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const t = setTimeout(() => go(index + 1), INTERVAL)
    return () => clearTimeout(t)
  }, [index, paused, count, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured"
      className="relative isolate h-[min(88vh,760px)] min-h-[560px] overflow-hidden bg-leaf-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      {slides.map((s, i) => {
        const active = i === index
        return (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ${active ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <Image
              src={s.image.src}
              alt={s.image.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover transition-transform duration-[7000ms] ease-out ${active ? 'scale-105' : 'scale-100'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-leaf-950/90 via-leaf-950/55 to-transparent" />
            <div className="container-x relative flex h-full items-center">
              <div className={`max-w-xl text-white transition duration-700 ${active ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-6 opacity-0'}`}>
                <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-sun-400 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-leaf-900">
                  {s.eyebrow}
                </p>
                {i === 0 ? (
                  <h1 className="font-script text-6xl leading-none text-sun-300 sm:text-8xl">{s.title}</h1>
                ) : (
                  <h2 className="text-4xl font-semibold leading-[1.05] text-white sm:text-6xl">{s.title}</h2>
                )}
                <p className="mt-5 text-lg leading-relaxed text-white/85">{s.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={s.cta.href} className="btn-primary" tabIndex={active ? 0 : -1}>
                    {s.cta.label}
                    <span aria-hidden>→</span>
                  </Link>
                  {i === 0 && (
                    <Link href="/distributors" className="btn-ghost text-white" tabIndex={active ? 0 : -1}>
                      Distributor enquiries
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className="container-x absolute inset-x-0 bottom-8 flex items-center justify-between">
        <div className="flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}: ${s.title}`}
              aria-current={i === index}
              className="group relative h-1.5 w-10 overflow-hidden rounded-full bg-white/30"
            >
              <span
                className={`absolute inset-y-0 left-0 rounded-full bg-sun-400 ${i === index ? (paused ? 'w-full' : 'w-full animate-[grow_6.5s_linear]') : i < index ? 'w-full' : 'w-0'}`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="grid size-11 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-leaf-900">
            ←
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="grid size-11 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-leaf-900">
            →
          </button>
        </div>
      </div>
      <style>{`@keyframes grow{from{width:0}to{width:100%}}`}</style>
    </section>
  )
}
