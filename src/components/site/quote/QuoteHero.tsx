import type { CSSProperties } from 'react'

import { IntakeButton } from '@/components/site/IntakeButton'
import { InView } from '@/components/site/quote/InView'

import styles from './QuoteHero.module.css'

const CASES = ['Dental implants and full-mouth work', 'Bariatric surgery', 'Knee, hip and spine surgery', 'Cosmetic surgery', 'IVF and fertility', 'Other big procedures']
const CARD_LABEL = 'Example: a $24,000 dental quote for a full upper arch, marked up by Myrakal: implants cut from $12,000 to $9,600 at a vetted office, the hybrid denture from $7,800 to $6,400, and $3,000 from the dental plan split across two plan years. New total $17,200, or $1,433 a month at 0% for 12 months. $6,800 less, with extractions booked.'
const d = (s: number) => ({ '--d': `${s}s` }) as CSSProperties
const note = `${styles.nt} mt-1.5 inline-block font-tight text-[15px] font-bold text-claret`

function Struck({ children, at }: { children: string; at: number }) {
  return <span className="relative inline-block">{children}<span className={styles.st} style={d(at)} /></span>
}

function Row({ item, price, at, fix }: { item: string; price: string; at?: number; fix?: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span>{item}</span>
      {at === undefined ? <span>{price}</span> : <span className="text-right"><Struck at={at}>{price}</Struck><br /><span className={note} style={d(at + 0.3)}>{fix}</span></span>}
    </div>
  )
}

function QuoteCard() {
  return (
    <InView role="img" aria-label={CARD_LABEL} className="relative min-w-0 flex-[1_1_480px] pt-3 sm:pb-10">
      <div aria-hidden="true" className="-rotate-[1.2deg] rounded-md bg-white px-8 pt-8 pb-7 font-plex text-sm text-[#2b2622] shadow-[0_1px_0_#e6e2dc,0_30px_70px_rgba(21,18,15,.14)]">
        <div className="flex justify-between gap-3 border-b border-dashed border-[#cfc9c1] pb-3.5">
          <div><div className="text-[15px] font-medium">Lakeview Dental Group</div><div className="mt-1 text-[#6e6862]">Treatment plan, full arch upper</div></div>
          <div className="text-right font-tight text-xs font-semibold text-claret">Example</div>
        </div>
        <div className="flex flex-col gap-4 py-[18px]">
          <Row item="Extractions (6)" price="$1,800" />
          <Row item="Implants (4)" price="$12,000" at={0.6} fix="$9,600 at a vetted office" />
          <Row item="Bone graft" price="$2,400" />
          <Row item="Hybrid denture" price="$7,800" at={1.4} fix="$6,400 same lab" />
          <div className={`${styles.nt} flex justify-between gap-3 font-tight text-[15px] font-semibold text-claret`} style={d(2.3)}><span>Dental plan, split across two plan years</span><span>&minus;$3,000</span></div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-[#cfc9c1] pt-4">
          <span className="font-medium">Total</span>
          <span className="text-[#6e6862]"><Struck at={2.9}>$24,000</Struck></span>
        </div>
        <div className="mt-3.5 flex justify-end">
          <span className="relative inline-block px-3 py-1.5">
            <span className={`${styles.hl} px-1.5 font-tight text-[30px] font-extrabold text-coal`} style={d(3.3)}>$17,200</span>
            <span className={`${styles.rg} absolute -inset-x-2.5 -inset-y-1 rounded-[50%] border-[2.5px] border-claret`} style={d(3.7)} />
          </span>
        </div>
        <div className={`${styles.nt} mt-3 text-right font-tight text-[15px] font-semibold text-claret`} style={d(4.1)}>0% for 12 months, no deferred interest: $1,433/mo</div>
      </div>
      <div aria-hidden="true" className={`${styles.nt} relative mt-4 flex sm:absolute sm:bottom-0 sm:-left-[18px] sm:mt-0 items-center gap-2.5 rounded-xl bg-coal px-[18px] py-3.5 text-[15px] text-white shadow-[0_12px_30px_rgba(21,18,15,.25)]`} style={d(4.6)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e39aa3" strokeWidth="2.5"><path d="M5 12l5 5L20 7" /></svg>
        <span>$6,800 less. Extractions booked.</span>
      </div>
    </InView>
  )
}

export function QuoteHero({ page = 'quote', title = "Send us the quote. We'll handle the money and the logistics." }: { page?: string; title?: string }) {
  return (
    <>
      <section className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-12 pb-24">
        <div className="min-w-0 flex-[1_1_460px]">
          <p className="mb-5 flex items-center gap-2 text-[15px] text-[#57514b]"><span className={`${styles.live} size-2 rounded-full bg-claret`} />Now taking cases in Chicagoland</p>
          <h1 className="text-[44px] leading-[0.98] font-extrabold tracking-[-2.5px] md:text-[72px]">{title}</h1>
          <p className="mt-7 max-w-[500px] text-xl leading-normal text-[#4a443f]">Insurance, real prices, payment plans, booking and every bill. Your options in 24 hours.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <IntakeButton location={`${page}-hero`} className="rounded-xl bg-claret px-7 py-5 text-lg font-bold text-white hover:bg-claret-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret">Send your quote</IntakeButton>
            <span className="max-w-[240px] text-[15px] leading-[1.4] text-[#57514b]">Free to compare. One fee, only if you book with us.</span>
          </div>
        </div>
        <QuoteCard />
      </section>
      <section id="cases" aria-labelledby="cases-title" className="scroll-mt-24 mx-auto -mt-10 max-w-[1200px] px-6 pb-[88px]">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5 rounded-[18px] border border-line bg-white px-8 py-7">
          <h2 id="cases-title" className="flex-none text-[22px] font-bold">Cases we run</h2>
          <ul aria-labelledby="cases-title" className="m-0 flex flex-[1_1_600px] list-none flex-wrap gap-2.5 p-0">
            {CASES.map((c) => <li key={c} className="rounded-full border-[1.5px] border-coal px-4 py-2.5 text-base font-semibold">{c}</li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
