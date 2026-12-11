import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/PageHero'
import { EnquiryForm } from '@/components/EnquiryForm'
import { getProducts, getSettings } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contact us',
  description: 'Contact HSM International Limited in Abuja. Head office at Citec Estate, Mbora, Jabi Airport Road. Factory in Durumi District. Call 09-292081.',
  alternates: { canonical: '/contact' },
}

const tel = (p: string) => `tel:+234${p.replace(/\D/g, '').replace(/^0/, '')}`

export default async function ContactPage() {
  const [s, products] = await Promise.all([getSettings(), getProducts()])
  // The brief asks for real HSM product photos on this page.
  const photos = products.flatMap((p) => p.images.filter((i) => !i.illustrative)).slice(0, 3)
  const mapQuery = encodeURIComponent('Citec Estate, Mbora, Jabi Airport Road, Abuja')

  return (
    <>
      <PageHero tone="paper" accent={['hear']} eyebrow="Contact us" title="We would love to hear from you" text="Questions about our products, a delivery or a partnership? Call, email or send us a message." />
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-6">
          {[s.office, s.factory].map((loc) => (
            <div key={loc.label} className="rounded-[28px] bg-paper p-7 ring-1 ring-leaf-900/8 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(11,61,31,.5)]">
              <p className="eyebrow">{loc.label}</p>
              <address className="mt-3 not-italic text-lg font-semibold leading-snug text-leaf-900">{loc.address}</address>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {loc.phones.map((p) => (
                  <a key={p} href={tel(p)} className="font-bold text-leaf-700 hover:underline">☎ {p}</a>
                ))}
                <a href={`mailto:${loc.email}`} className="font-bold text-leaf-700 hover:underline">✉ {loc.email}</a>
              </div>
            </div>
          ))}
          {s.managers.length > 0 && (
            <div className="rounded-[28px] bg-paper p-7 ring-1 ring-leaf-900/8">
              <p className="eyebrow">Key contacts</p>
              <ul className="mt-3 divide-y divide-leaf-900/10">
                {s.managers.map((m) => (
                  <li key={m.name} className="py-4 first:pt-1 last:pb-0">
                    <p className="text-sm font-semibold uppercase tracking-wide text-ink/60">{m.role}</p>
                    <p className="text-lg font-semibold leading-snug text-leaf-900">{m.name}</p>
                    <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      {m.phone && <a href={tel(m.phone)} className="font-bold text-leaf-700 hover:underline">☎ {m.phone}</a>}
                      {m.email && <a href={`mailto:${m.email}`} className="font-bold text-leaf-700 hover:underline">✉ {m.email}</a>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="overflow-hidden rounded-[28px] ring-1 ring-leaf-900/10">
            <iframe
              title="Map showing HSM International head office, Jabi Airport Road, Abuja"
              src={`https://maps.google.com/maps?q=${mapQuery}&z=14&output=embed`}
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-sm text-ink/75">
            Want to stock HSM? Use our <Link href="/distributors" className="font-bold text-leaf-700 underline">distributor and wholesale form</Link> for a faster reply from sales.
          </p>
        </div>
        <div className="h-fit rounded-[28px] bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(11,61,31,.4)] ring-1 ring-leaf-900/8 sm:p-10">
          <h2 className="text-3xl font-semibold">Send us a message</h2>
          <p className="mb-8 mt-2 text-ink/70">Fields marked * are required.</p>
          <EnquiryForm mode="contact" products={[]} />
        </div>
      </section>
      {photos.length > 0 && (
        <section className="container-x">
          <div className="tray bg-leaf-900 px-6 py-14 sm:px-12">
            <p className="font-script text-4xl text-sun-300">{s.slogan}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {photos.map((p) => (
                <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-[22px]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
