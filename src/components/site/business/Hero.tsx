import { MAILTO } from '@/lib/contact'

const REPORT = [
  ['Quoted price', 'what the first provider asked'],
  ['Paid price', 'what the plan and employee actually paid'],
  ['Savings', 'for the plan and for the employee'],
  ['Experience', 'how the employee rated it'],
]

export function BusinessHero() {
  return (
    <section aria-labelledby="business-title" className="mt-6 bg-coal text-paper">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-14 px-6 py-14 md:py-[88px]">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#3a3430] px-3 py-1.5 font-plex text-xs">
            <span className="myr-pulse size-1.5 rounded-full bg-[#e0475c]" />
            FOR EMPLOYERS · NOW TAKING PILOTS
          </p>
          <h1 id="business-title" className="mt-6 text-[40px] leading-[1.03] font-medium tracking-[-0.03em] md:text-[56px]">
            Your employees&apos; big procedures, handled end to end.<br /><span className="text-[#e39aa3]">And priced right for your plan.</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-lg leading-[1.5] text-[#b9b2aa] md:text-[19px]">Implants, surgeries, fertility and other procedures over $5,000 are where spending spikes and employees get lost. Myrakal checks coverage, compares fair all-in prices and runs every step for them.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAILTO.employers} className="rounded-[10px] bg-claret px-7 py-[18px] text-[17px] font-semibold text-white shadow-[0_6px_18px_rgba(138,28,43,.35)] hover:bg-claret-dark">Start a 60-day pilot →</a>
            <a href="#pilot" className="rounded-[10px] border-[1.5px] border-white px-7 py-[18px] text-[17px] font-semibold text-white">How a pilot works</a>
          </div>
        </div>
        <figure aria-labelledby="report-title" className="m-0 min-w-0 flex-[1_1_380px] rounded-[14px] bg-white p-[18px] text-coal shadow-[0_40px_80px_rgba(0,0,0,.35)]">
          <figcaption id="report-title" className="border-b border-[#efece7] pb-3 text-sm font-semibold">What you see for every case</figcaption>
          <dl className="m-0 mt-2">
            {REPORT.map(([term, detail]) => (
              <div key={term} className="flex justify-between gap-4 border-b border-[#efece7] py-3 last:border-0">
                <dt className="font-semibold">{term}</dt>
                <dd className="m-0 text-right text-sm text-stone">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 font-plex text-[11px] text-stone">Never anyone&apos;s health details.</p>
        </figure>
      </div>
    </section>
  )
}
