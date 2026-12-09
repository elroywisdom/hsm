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
      className="tray grain relative isolate h-[calc(100svh-120px)] max-h-[820px] min-h-[600px] bg-leaf-950"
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
              className={`object-cover transition-transform duration-[8000ms] ease-out ${active ? 'scale-[1.08]' : 'scale-100'}`}
            />
            <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(6,37,20,.92)_0%,rgba(6,37,20,.6)_38%,rgba(6,37,20,0)_70%),linear-gradient(0deg,rgba(6,37,20,.55),transparent_35%)]" />
            <div className="relative flex h-full items-end px-6 pb-28 sm:items-center sm:px-12 sm:pb-0 lg:px-16">
              <div className={`hero-copy max-w-2xl text-white ${active ? 'is-active' : ''}`}>
                <p className="hc mb-5 inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-[13px] font-semibold text-sun-200 ring-1 ring-white/20 backdrop-blur-md">
                  <span className="size-2 rounded-full bg-sun-400 shadow-[0_0_0_4px_rgba(255,213,46,.25)]" />
                  {s.eyebrow}
                </p>
                {i === 0 ? (
                  <h1 className="hc font-script text-[clamp(64px,11vw,148px)] leading-[0.9] text-sun-300 drop-shadow-[0_6px_30px_rgba(0,0,0,.35)]">{s.title}</h1>
                ) : (
                  <h2 className="hc text-[clamp(40px,6.4vw,84px)] font-semibold leading-[0.98] text-white">{s.title}</h2>
                )}
                <p className="hc mt-6 max-w-lg text-lg leading-relaxed text-white/85">{s.text}</p>
                <div className="hc mt-9 flex flex-wrap gap-3">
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

      <div className="absolute inset-x-0 bottom-6 flex items-center justify-between px-6 sm:bottom-8 sm:px-12 lg:px-16">
        <div className="flex items-center gap-4">
          <span className="font-display text-sm tabular-nums text-white/80">
            <span className="text-white">{String(index + 1).padStart(2, '0')}</span> / {String(count).padStart(2, '0')}
          </span>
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
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className="grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/30 backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-sun-400 hover:text-leaf-950">
            ←
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className="grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/30 backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-sun-400 hover:text-leaf-950">
            →
          </button>
        </div>
      </div>
      <a href="#range" aria-label="Scroll to our range" className="absolute right-6 top-6 hidden size-32 sm:right-10 sm:top-10 md:block">
        <svg viewBox="0 0 120 120" className="size-full animate-spin-slow text-sun-300" aria-hidden>
          <defs><path id="ring" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
          <text fontSize="11.5" fontWeight="700" letterSpacing="3.2" fill="currentColor"><textPath href="#ring">BAKED IN ABUJA · SINCE 1992 · ENJOY THE TASTE ·</textPath></text>
        </svg>
        <span className="absolute inset-0 m-auto grid size-14 place-items-center rounded-full bg-sun-400 text-xl text-leaf-950 transition-transform duration-500 hover:scale-110">↓</span>
      </a>
      <style>{`@keyframes grow{from{width:0}to{width:100%}}
.hero-copy .hc{opacity:0;transform:translateY(26px);transition:opacity .9s var(--ease-out-expo),transform .9s var(--ease-out-expo)}
.hero-copy.is-active .hc{opacity:1;transform:none}
.hero-copy.is-active .hc:nth-child(1){transition-delay:.15s}.hero-copy.is-active .hc:nth-child(2){transition-delay:.28s}
.hero-copy.is-active .hc:nth-child(3){transition-delay:.42s}.hero-copy.is-active .hc:nth-child(4){transition-delay:.56s}
@media (prefers-reduced-motion: reduce){.hero-copy .hc{opacity:1;transform:none}}`}</style>
    </section>
  )
}
