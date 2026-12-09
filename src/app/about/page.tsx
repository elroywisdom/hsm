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

export default async function AboutPage() {
  const [s, products] = await Promise.all([getSettings(), getProducts()])
  const bread = products.find((p) => p.slug === 'milk-and-sweet-bread')?.images[0]
  return (
    <>
      <PageHero tone="leaf" accent={['Abuja']} eyebrow="About HSM" title={`Baking in Abuja since ${s.founded}`} text={`${s.companyName} makes biscuits, bread and confectionery for homes, shops and businesses across Nigeria.`} />

      <section className="container-x grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-4xl font-semibold">Over three decades of great taste</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/75">
            <p>
              {s.companyName} was registered on 1 July {s.founded} ({s.rcNumber}). From our factory in Durumi District, Abuja, we bake our signature malted milk biscuits, a family of sliced breads and a full confectionery range.
            </p>
            <p>{s.mission}</p>
          </div>
          <p className="mt-8 font-script text-6xl text-malt-dark">{s.slogan}</p>
        </div>
        {bread && (
          <Reveal variant="clip" className="tray relative aspect-[4/5]">
            <Image src={bread.src} alt={bread.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        )}
      </section>

      <section className="container-x">
        <div className="tray bg-paper px-6 py-16 sm:px-12 sm:py-20">
          <p className="eyebrow">What we stand for</p>
          <h2 className="mt-3 text-4xl font-semibold">Our values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="rounded-[24px] p-7" style={{ background: ['#ffe27a', '#cfe8c6', '#f4b25e', '#f7b49b'][i] }}>
                <span className="font-display text-5xl font-semibold text-leaf-900/30">0{i + 1}</span>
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
      <CtaBand />
    </>
  )
}
