export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="wheat-bg relative overflow-hidden border-b border-leaf-900/10 bg-sun-100/60">
      <div className="container-x py-16 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-ink/75">{text}</p>}
      </div>
    </section>
  )
}
