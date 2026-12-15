import { IntakeButton } from '@/components/site/IntakeButton'

export function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-[1080px] px-6 pt-2 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-lg bg-coal px-8 py-14 text-paper md:px-12">
        <div>
          <h2 id="cta-title" className="font-tight text-4xl font-medium tracking-[-0.02em]">Need care? Just ask.</h2>
          <p className="mt-3 text-lg text-[#b9b2aa]">Comparing is free. We only charge when we book.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <IntakeButton location="closing" className="rounded-[10px] bg-white px-7 py-[18px] text-[17px] font-semibold text-claret" />
          <a href="/business" className="rounded-[10px] border-[1.5px] border-white px-7 py-[18px] text-[17px] font-semibold text-white">For employers</a>
        </div>
      </div>
    </section>
  )
}
