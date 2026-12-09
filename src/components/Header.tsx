import Link from 'next/link'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { nav } from '@/lib/nav'

export function Header() {
  return (
    <>
      <header className="sticky top-3 z-50 mt-3">
        <div className="container-x">
          <div className="flex h-16 items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/92 pl-3 pr-2 shadow-[0_18px_40px_-20px_rgba(0,0,0,.6)] backdrop-blur-xl sm:pl-5">
            <Link href="/" className="shrink-0 transition-transform duration-500 ease-(--ease-spring) hover:-rotate-3 hover:scale-105">
              <Logo className="h-11 w-auto" />
            </Link>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1 text-[15px] font-semibold text-cream/85">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="rounded-full px-4 py-2 transition-colors duration-300 hover:bg-white/8 hover:text-cream">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <Link href="/distributors" className="btn-primary hidden !py-2.5 sm:inline-flex">
                Become a distributor
              </Link>
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
