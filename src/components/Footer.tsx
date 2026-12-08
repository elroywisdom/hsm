import Link from 'next/link'
import { Logo } from './Logo'
import { getCategories, getSettings } from '@/lib/content'

export async function Footer() {
  const [s, categories] = await Promise.all([getSettings(), getCategories()])
  return (
    <footer className="relative overflow-hidden bg-leaf-950 text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo className="h-14 w-auto" />
          <p className="font-script text-3xl text-sun-400">{s.slogan}</p>
          <p className="text-sm leading-relaxed">
            Biscuits, bread and confectionery made in Abuja since {s.founded}. {s.rcNumber}.
          </p>
        </div>
        <div>
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-widest text-sun-300">Products</h2>
          <ul className="space-y-1 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link className="inline-block py-1 hover:text-sun-300" href={`/products?category=${c.slug}`}>{c.title}</Link>
              </li>
            ))}
            <li><Link className="inline-block py-1 hover:text-sun-300" href="/products">All products</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-widest text-sun-300">Company</h2>
          <ul className="space-y-1 text-sm">
            <li><Link className="inline-block py-1 hover:text-sun-300" href="/about">About HSM</Link></li>
            <li><Link className="inline-block py-1 hover:text-sun-300" href="/about#quality">Quality &amp; laboratory</Link></li>
            <li><Link className="inline-block py-1 hover:text-sun-300" href="/distributors">Become a distributor</Link></li>
            <li><Link className="inline-block py-1 hover:text-sun-300" href="/distributors?type=wholesale">Wholesale orders</Link></li>
            <li><Link className="inline-block py-1 hover:text-sun-300" href="/contact">Contact us</Link></li>
          </ul>
        </div>
        <div className="space-y-4 text-sm">
          <h2 className="mb-4 font-sans text-sm font-bold uppercase tracking-widest text-sun-300">Get in touch</h2>
          <address className="not-italic leading-relaxed">
            <strong className="text-white">{s.office.label}</strong>
            <br />
            {s.office.address}
          </address>
          <p>
            <a className="inline-block py-1 hover:text-sun-300" href={`tel:+234${s.office.phones[0].replace(/\D/g, '').replace(/^0/, '')}`}>{s.office.phones[0]}</a>
            <br />
            <a className="inline-block py-1 hover:text-sun-300" href={`mailto:${s.office.email}`}>{s.office.email}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>© {s.companyName}. All rights reserved.</p>
          <p>All HSM products are registered with NAFDAC.</p>
        </div>
      </div>
    </footer>
  )
}
