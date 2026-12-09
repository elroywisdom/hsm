import type { Metadata } from 'next'
import Image from 'next/image'
import { Suspense } from 'react'
import { PageHero } from '@/components/PageHero'
import { EnquiryForm, TradeEnquiryForm } from '@/components/EnquiryForm'
import { getProducts, getSlides } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Distributor & wholesale enquiries',
  description: 'Become an HSM International distributor or order biscuits, bread and confectionery in bulk for your store, hotel or business in Nigeria.',
  alternates: { canonical: '/distributors' },
}

const benefits = [
  ['Fresh, daily supply', 'Bread and confectionery baked every day in Abuja and delivered fresh to your business.'],
  ['Trade pricing', 'Competitive distributor and wholesale margins on the full HSM range.'],
  ['Trusted, registered products', 'Every product is NAFDAC registered and checked in our in-house laboratory.'],
  ['A brand customers know', 'HSM has been on Abuja tables since 1992. Our yellow and green packs sell.'],
]

const steps = [
  ['Send the form', 'Tell us about your business and what you would like to stock.'],
  ['We call you', 'Our sales team calls within two working days to discuss pricing and delivery.'],
  ['Start selling', 'Receive your first delivery and put HSM on your shelves.'],
]

export default async function DistributorsPage() {
  const [products, slides] = await Promise.all([getProducts(), getSlides()])
  const list = products.map((p) => ({ slug: p.slug, name: p.name }))
  const img = slides.find((s) => s.cta.href === '/distributors')?.image ?? slides[0].image
  return (
    <>
      <PageHero
        tone="green"
        accent={['HSM']}
        eyebrow="Distributors & wholesale"
        title="Grow with HSM International"
        text="Join our distributor network or order in bulk. Fill in the form and our sales team will call you within two working days."
      />
      <section className="container-x grid gap-14 py-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-10">
          <div className="tray relative aspect-[4/3]">
            <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Why stock HSM</h2>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              {benefits.map(([t, d]) => (
                <div key={t} className="rounded-[22px] bg-paper p-5 ring-1 ring-leaf-900/8">
                  <dt className="font-bold text-leaf-800">{t}</dt>
                  <dd className="mt-1 text-sm text-ink/70">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">How it works</h2>
            <ol className="mt-6 space-y-4">
              {steps.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun-400 font-display text-lg font-bold text-leaf-900">{i + 1}</span>
                  <div>
                    <p className="font-bold text-leaf-900">{t}</p>
                    <p className="text-sm text-ink/70">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div id="form" className="h-fit rounded-[28px] bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(11,61,31,.4)] ring-1 ring-leaf-900/8 sm:p-10 lg:sticky lg:top-28">
          <h2 className="text-3xl font-semibold">Send an enquiry</h2>
          <p className="mb-8 mt-2 text-ink/70">Fields marked * are required.</p>
          <Suspense fallback={<EnquiryForm mode="trade" products={list} />}>
            <TradeEnquiryForm products={list} />
          </Suspense>
        </div>
      </section>
    </>
  )
}
