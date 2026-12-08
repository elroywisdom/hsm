import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="font-script text-6xl text-malt-dark">Oops!</p>
        <h1 className="mt-4 text-4xl font-semibold">We couldn&apos;t find that page</h1>
        <p className="mt-3 text-ink/70">It may have moved. Try our products instead.</p>
        <Link href="/products" className="btn-primary mt-8">See our products</Link>
      </div>
    </section>
  )
}
