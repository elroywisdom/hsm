import Link from 'next/link'
import { Logo } from './Logo'
import { WheatMark } from './motion'
import { getCategories, getSettings } from '@/lib/content'

export async function Footer() {
  const [s, categories] = await Promise.all([getSettings(), getCategories()])
  const tel = (p: string) => `tel:+234${p.replace(/\D/g, '').replace(/^0/, '')}`
  return (
    <footer className="container-x pb-3 pt-3">
      <div className="tray bg-leaf-950 text-white/80">
        <div aria-hidden className="adire absolute inset-0 opacity-25 invert" />
        <div className="relative grid gap-12 px-7 pb-10 pt-16 sm:px-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div className="space-y-5">
            <Logo className="h-14 w-auto" />
            <p className="max-w-xs text-[15px] leading-relaxed">
              Biscuits, bread and confectionery made in Abuja since {s.founded}. {s.rcNumber}.
            </p>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/15">
              <span aria-hidden className="flex h-3 w-5 overflow-hidden rounded-sm">
                <span className="w-1/3 bg-[#008751]" />
                <span className="w-1/3 bg-white" />
                <span className="w-1/3 bg-[#008751]" />
              </span>
              Proudly made in Nigeria
            </p>
          </div>
          <div>
            <h2 className="mb-4 font-sans text-sm font-bold text-sun-300">Products</h2>
            <ul className="space-y-1 text-[15px]">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link className="inline-block py-1 transition hover:translate-x-1 hover:text-sun-300" href={`/products?category=${c.slug}`}>{c.title}</Link>
                </li>
              ))}
              <li><Link className="inline-block py-1 transition hover:translate-x-1 hover:text-sun-300" href="/products">All products</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-sans text-sm font-bold text-sun-300">Company</h2>
            <ul className="space-y-1 text-[15px]">
              {[
                ['/about', 'About HSM'],
                ['/about#quality', 'Quality & laboratory'],
                ['/distributors', 'Become a distributor'],
                ['/distributors?type=wholesale', 'Wholesale orders'],
                ['/contact', 'Contact us'],
              ].map(([h, l]) => (
                <li key={h}><Link className="inline-block py-1 transition hover:translate-x-1 hover:text-sun-300" href={h}>{l}</Link></li>
              ))}
            </ul>
          </div>
          <div className="space-y-4 text-[15px]">
            <h2 className="mb-4 font-sans text-sm font-bold text-sun-300">Visit or call</h2>
            <address className="not-italic leading-relaxed">
              <strong className="text-white">{s.office.label}</strong>
              <br />
              {s.office.address}
            </address>
            <p>
              <a className="inline-block py-1 hover:text-sun-300" href={tel(s.office.phones[0])}>{s.office.phones[0]}</a>
              <br />
              <a className="inline-block py-1 hover:text-sun-300" href={`mailto:${s.office.email}`}>{s.office.email}</a>
            </p>
          </div>
        </div>
        <div className="relative overflow-hidden px-4 pb-6">
          <p aria-hidden className="select-none whitespace-nowrap text-center font-script text-[clamp(72px,17vw,250px)] leading-[1.05] text-sun-400/90">
            {s.slogan}
          </p>
        </div>
        <div className="relative flex flex-col gap-2 border-t border-white/10 px-7 py-6 text-xs text-white/60 sm:flex-row sm:justify-between sm:px-12">
          <p>© {s.companyName}. All rights reserved.</p>
          <p className="flex items-center gap-2"><WheatMark className="size-3.5" /> All HSM products are registered with NAFDAC.</p>
        </div>
      </div>
    </footer>
  )
}
