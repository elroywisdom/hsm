import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/PageHero'
import { CtaBand } from '@/components/CtaBand'
import { Reveal } from '@/components/motion'
import { brandImages, getProducts, getSettings } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About us',
  description: 'HSM International Limited has baked biscuits, bread and confectionery in Abuja since 1992, with an in-house laboratory to guarantee quality.',
  alternates: { canonical: '/about' },
}

const values = [
  ['Quality first', 'Every batch is checked in our laboratory before it leaves the factory.'],
  ['Fresh every day', 'We bake daily in Abuja so our bread reaches you soft and fresh.'],
  ['Made for Nigerian families', 'Honest ingredients and pack sizes for every home and every budget.'],
  ['Partners in growth', 'We grow with our distributors, retailers and wholesale customers.'],
]

const tel = (p: string) => `tel:+234${p.replace(/\D/g, '').replace(/^0/, '')}`

export default async function AboutPage() {
  const [s, products] = await Promise.all([getSettings(), getProducts()])
  const bread = products.find((p) => p.slug === 'milk-and-sweet-bread')?.images[0]
  return (
    <>
      <PageHero tone="green" accent={['Abuja']} eyebrow="About HSM" title={`Baking in Abuja since ${s.founded}`} text={`${s.companyName} makes biscuits, bread and confectionery for homes, shops and businesses across Nigeria.`} />

      <section className="container-x grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-4xl font-semibold">Over three decades of great taste</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
            <p>
              {s.companyName} was registered on 1 July {s.founded} ({s.rcNumber}). From our factory in Durumi District, Abuja, we bake our signature malted milk biscuits, a family of sliced breads and a full confectionery range.
            </p>
            <p>{s.purpose} We bake for homes, shops, hotels and distributors, and every product carries the same promise of quality.</p>
          </div>
          <p className="mt-8 font-script text-6xl text-malt-dark">{s.slogan}</p>
        </div>
        {bread && (
          <Reveal variant="clip" className="tray relative aspect-[4/5]">
            <Image src={bread.src} alt={bread.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        )}
      </section>

      <section id="mission" className="container-x scroll-mt-32 pb-20 sm:pb-28">
        <div className="tray bg-leaf-900 px-6 py-16 text-white sm:px-12 sm:py-20">
          <p className="eyebrow !text-sun-300">Who we are</p>
          <h2 className="mt-3 text-4xl font-semibold text-white">Purpose, mission &amp; vision</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              ['Our purpose', s.purpose],
              ['Our mission', s.mission],
              ['Our vision', s.vision],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="rounded-[24px] bg-white/[.06] p-7 ring-1 ring-white/15">
                <h3 className="font-display text-2xl font-semibold text-sun-300">{t}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/85">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x">
        <div className="tray bg-paper px-6 py-16 sm:px-12 sm:py-20">
          <p className="eyebrow">What we stand for</p>
          <h2 className="mt-3 text-4xl font-semibold">Our values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="rounded-[24px] bg-[#fffcf5] p-7 ring-1 ring-leaf-900/12">
                <span className="font-display text-5xl font-semibold text-malt">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-ink/80">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="quality" className="container-x grid scroll-mt-32 items-center gap-14 py-20 sm:py-28 lg:grid-cols-2">
        <Reveal variant="clip" className="tray relative aspect-[4/3]">
          <Image src={brandImages.lab.src} alt={brandImages.lab.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
        <div>
          <p className="eyebrow">Quality &amp; laboratory</p>
          <h2 className="mt-3 text-4xl font-semibold">A state-of-the-art laboratory</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            To ensure quality, we run our own laboratory at the factory. Raw materials, dough and finished products are checked against our standards so that every pack carries the same great taste.
          </p>
          <div className="mt-8 overflow-hidden rounded-[22px] ring-1 ring-leaf-900/10">
            <table className="w-full text-left text-sm">
              <caption className="bg-leaf-700 px-4 py-3 text-left font-bold text-white">NAFDAC registration numbers</caption>
              <tbody>
                {products.filter((p) => p.nafdacNumber).map((p) => (
                  <tr key={p.slug} className="border-t border-leaf-900/10 bg-white odd:bg-leaf-100/40">
                    <th scope="row" className="px-4 py-3 font-semibold text-leaf-900">{p.name}</th>
                    <td className="px-4 py-3 font-mono text-leaf-800">{p.nafdacNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section id="leadership" className="container-x scroll-mt-32 pb-20 sm:pb-28">
        <div className="tray bg-paper px-6 py-16 sm:px-12 sm:py-20">
          <p className="eyebrow">Leadership</p>
          <h2 className="mt-3 text-4xl font-semibold">Ownership &amp; management</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal className="rounded-[24px] bg-[#fffcf5] p-7 ring-1 ring-leaf-900/12">
              <h3 className="text-xl font-semibold">Directors</h3>
              <ul className="mt-3 space-y-1 text-lg text-ink/80">
                {s.directors.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={100} className="rounded-[24px] bg-[#fffcf5] p-7 ring-1 ring-leaf-900/12">
              <h3 className="text-xl font-semibold">{s.shareholders.length > 1 ? 'Shareholders' : 'Shareholder'}</h3>
              <ul className="mt-3 space-y-1 text-lg text-ink/80">
                {s.shareholders.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </Reveal>
            {s.managers.map((m, i) => (
              <Reveal key={m.name} delay={(i + 2) * 100} className="rounded-[24px] bg-[#fffcf5] p-7 ring-1 ring-leaf-900/12">
                <p className="eyebrow">{m.role}</p>
                <h3 className="mt-2 text-xl font-semibold">{m.name}</h3>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  {m.phone && <a href={tel(m.phone)} className="font-bold text-leaf-700 hover:underline">☎ {m.phone}</a>}
                  {m.email && <a href={`mailto:${m.email}`} className="font-bold text-leaf-700 hover:underline">✉ {m.email}</a>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
