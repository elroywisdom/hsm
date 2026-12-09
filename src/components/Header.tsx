import Link from 'next/link'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { Ticker } from './motion'
import { nav } from '@/lib/nav'

export function Header() {
  return (
    <>
      <div className="bg-leaf-900 py-2 text-[12px] font-semibold tracking-wide text-sun-200">
        <Ticker slow items={['Proudly Nigerian', 'Baked fresh in Abuja since 1992', 'Every product NAFDAC registered', 'Checked in our own laboratory', 'Distributor and wholesale enquiries open', 'Call 09-292081']} />
      </div>
      <header className="sticky top-3 z-50 mt-3">
        <div className="container-x">
          <div className="flex h-16 items-center justify-between gap-4 rounded-full border border-leaf-900/10 bg-paper/85 pl-3 pr-2 shadow-[0_8px_30px_-18px_rgba(11,61,31,.45)] backdrop-blur-xl sm:pl-5">
            <Link href="/" className="shrink-0 transition-transform duration-500 ease-(--ease-spring) hover:-rotate-3 hover:scale-105">
              <Logo className="h-11 w-auto" />
            </Link>
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1 text-[15px] font-semibold text-leaf-900">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="rounded-full px-4 py-2 transition-colors duration-300 hover:bg-leaf-100">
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
