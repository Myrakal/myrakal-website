import { IntakeButton } from '@/components/site/IntakeButton'
import { OfferPopup } from '@/components/site/OfferPopup'
import { SitePage } from '@/components/site/SitePage'
import { QuoteClosing } from '@/components/site/quote/CasePlan'
import type { Corridor } from '@/lib/corridors'

const h2 = 'm-0 text-[34px] leading-[1.05] font-bold tracking-[-1px] md:text-[44px]'
const card = 'rounded-[18px] border border-line bg-white p-7 md:p-9'
const body = 'text-[17px] leading-normal text-[#4a443f]'

export function CorridorPage({ corridor: c }: { corridor: Corridor }) {
  return (
    <SitePage>
      <section className="mx-auto max-w-[1200px] px-6 pt-12 pb-20">
        <p className="mb-5 flex items-center gap-2 text-[15px] text-[#57514b]"><span className="size-2 rounded-full bg-claret" />Now taking cases in Chicagoland</p>
        <h1 className="max-w-[900px] text-[44px] leading-[0.98] font-extrabold tracking-[-2.5px] md:text-[72px]">{c.headline}</h1>
        <p className="mt-7 max-w-[620px] text-xl leading-normal text-[#4a443f]">{c.subhead}</p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <IntakeButton location={`${c.slug}-hero`} procedure={c.procedure} className="rounded-xl bg-claret px-7 py-5 text-lg font-bold text-white hover:bg-claret-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret">{c.cta}</IntakeButton>
          <span className="max-w-[240px] text-[15px] leading-[1.4] text-[#57514b]">Free to compare. One fee, only if you book with us.</span>
        </div>
      </section>
      <section aria-labelledby="how" className="mx-auto max-w-[1200px] px-6 pb-20">
        <h2 id="how" className={`scroll-mt-24 ${h2}`}>How it works</h2>
        <ol className="m-0 mt-8 grid list-none gap-4 p-0 md:grid-cols-3">
          {c.steps.map(([title, text], i) => (
            <li key={title} className={card}>
              <span className="flex size-10 items-center justify-center rounded-full bg-[#f6e9eb] text-lg font-bold text-claret">{i + 1}</span>
              <h3 className="m-0 mt-5 text-[22px] font-bold">{title}</h3>
              <p className={`m-0 mt-2.5 ${body}`}>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mx-auto grid max-w-[1200px] gap-4 px-6 pb-[104px] lg:grid-cols-[3fr_2fr]">
        <div className={card}>
          <h2 className={h2}>What we handle</h2>
          <ul className="m-0 mt-7 flex list-none flex-col gap-4 p-0">
            {c.handles.map((item) => (
              <li key={item} className="flex gap-3 text-lg leading-[1.35]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8a1c2b" strokeWidth="2.5" aria-hidden="true" className="mt-0.5 flex-none"><path d="M5 12l5 5L20 7" /></svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-8 rounded-[18px] bg-coal p-7 text-white md:p-9">
          <div>
            <h2 className={h2}>{c.keepTitle}</h2>
            <p className="m-0 mt-5 text-[17px] leading-normal text-[#d9d3cb]">{c.keep}</p>
          </div>
          <p className="m-0 border-t border-term-line pt-6 text-base leading-normal font-semibold">{c.fee}</p>
        </div>
      </section>
      <QuoteClosing page={c.slug} procedure={c.procedure} title={c.closing?.[0]} sub={c.closing?.[1]} cta={c.cta} examples={false} />
      <OfferPopup />
    </SitePage>
  )
}
