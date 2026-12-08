import Link from 'next/link'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { nav } from '@/lib/nav'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-leaf-900/10 bg-cream/90 backdrop-blur-md">
      <div className="hidden bg-leaf-900 text-xs text-white/85 sm:block">
        <div className="container-x flex h-9 items-center justify-between">
          <p>Proudly baked in Abuja since 1992 · NAFDAC registered</p>
          <a href="tel:+2349292081" className="font-semibold hover:text-sun-300">
            Call us: 09-292081
          </a>
        </div>
      </div>
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <Logo className="h-12 w-auto" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-semibold text-leaf-900">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="relative py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded after:bg-sun-500 after:transition hover:after:scale-x-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/distributors" className="btn-primary hidden sm:inline-flex">
            Become a distributor
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
