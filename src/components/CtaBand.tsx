import Link from 'next/link'

export function CtaBand() {
  return (
    <section className="container-x py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-sun-400 px-8 py-14 sm:px-14">
        <div aria-hidden className="absolute -right-16 -top-16 size-72 rounded-full bg-sun-300" />
        <div aria-hidden className="absolute -bottom-24 right-32 size-56 rounded-full bg-sun-500/40" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-leaf-800">Distributors &amp; wholesale</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Put HSM on your shelves</h2>
            <p className="mt-4 max-w-xl text-lg text-leaf-900/80">
              Whether you run a supermarket, a kiosk, a hotel or a distribution business, we will set you up with fresh stock and trade pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/distributors" className="btn-green">Become a distributor</Link>
            <Link href="/distributors?type=wholesale" className="btn border-2 border-leaf-900 text-leaf-900 hover:bg-leaf-900 hover:text-white">
              Place a wholesale order
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
