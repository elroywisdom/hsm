'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'
import { nav } from '@/lib/nav'

export function MobileMenu() {
  const pathname = usePathname()
  // The menu is open only on the page where it was opened, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (fn: (o: boolean) => boolean) => setOpenOn(fn(open) ? pathname : null)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="grid size-12 place-items-center rounded-full bg-white/10 text-cream ring-1 ring-white/15"
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && createPortal(
        <div id="mobile-menu" className="fixed inset-x-3 top-[92px] bottom-3 z-40 overflow-y-auto rounded-[28px] bg-leaf-900 px-6 py-8 shadow-2xl">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpenOn(null)} className="block border-b border-white/10 py-4 font-display text-3xl text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/distributors" onClick={() => setOpenOn(null)} className="btn-primary mt-8 w-full">
            Become a distributor
          </Link>
          <a href="tel:+2349292081" className="mt-4 block text-center text-white/80">
            Call 09-292081
          </a>
        </div>,
        document.body,
      )}
    </div>
  )
}
