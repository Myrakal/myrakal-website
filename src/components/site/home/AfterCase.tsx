import type { ReactNode } from 'react'

import s from './AfterCase.module.css'

const box = 'flex items-center justify-between gap-2 rounded-md border px-2.5 py-2'
const row = `${box} border-[#efece7]`
const hit = `${box} ${s.pop} border-claret`
const label = 'font-plex text-[11px] text-stone'
const bubble = 'max-w-[88%] rounded-lg px-2.5 py-1.5 text-[12px] leading-[1.35]'
const step = 'flex justify-between gap-2 rounded-md border px-2 py-1.5 font-plex text-[11px]'

function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded bg-[#f3e6e8] whitespace-nowrap px-2 py-[3px] font-plex text-[11px] text-claret">{children}</span>
}

const TILES: { title: string; body: string; cap: [string, string]; visual: ReactNode }[] = [
  {
    title: 'Cheaper prescriptions, moved for you.',
    body: 'Myra checks cash prices, coupons and mail order before every refill and moves it when she finds less. Your doctor stays in the loop.',
    cap: ['Refill check', 'every month'],
    visual: (
      <>
        <p className={label}>Atorvastatin 40 mg · 90-day supply</p>
        <p className={row}><span>Your pharmacy</span><span className={`font-plex ${s.st}`}>$142</span></p>
        <p className={hit}>
          <span className="font-semibold">Mail order, delivered</span>
          <span className="flex items-center gap-2"><span className="font-plex font-medium text-claret">$18</span><Badge>Moved</Badge></span>
        </p>
      </>
    ),
  },
  {
    title: 'Specialists, followed up.',
    body: 'Results, referrals and next visits get chased until they are done. You hear from Myra, not from a waiting room.',
    cap: ['Myra by text', 'no hold music'],
    visual: (
      <>
        <p className={`${bubble} bg-paper ${s.r1}`}>Your cardiologist never sent your echo results, so I called.</p>
        <p className={`${bubble} bg-paper ${s.r2}`}>They are in. Dr. Elena Marsh wants to see you again.</p>
        <p className={`${bubble} bg-paper ${s.r3}`}>I can book Tue, Dec 9 at 2:00. Reply YES.</p>
        <p className={`${bubble} self-end bg-claret text-white ${s.r4}`}>YES</p>
      </>
    ),
  },
  {
    title: 'Discounts you did not know you had.',
    body: 'Copay cards, unused benefits, HSA money and cash prices, found and claimed for you.',
    cap: ['Benefits sweep', 'first 24 hours'],
    visual: [
      ['Manufacturer copay card', '−$95/mo'],
      ['Unused vision benefit', '$150'],
      ['HSA money expiring Dec 31', '$410'],
    ].map(([name, value], i) => (
      <p key={name} className={`${row} ${s.pop}`} style={{ animationDelay: `${i * 0.8}s` }}>
        <span>{name}</span><span className="font-plex text-claret">{value}</span>
      </p>
    )),
  },
  {
    title: 'Every bill, checked line by line.',
    body: 'Forward it or snap a photo. Myra finds the errors and makes the calls to fix them.',
    cap: ['Bill review', 'every bill'],
    visual: (
      <>
        <p className="flex justify-between px-1 font-plex text-[12px]"><span>Room and board</span><span>$2,100</span></p>
        <p className="flex justify-between px-1 font-plex text-[12px]"><span>Lab panel</span><span>$380</span></p>
        <p className="flex justify-between px-1 font-plex text-[12px]"><span className={s.st}>Lab panel, billed twice</span><span className={s.st}>$380</span></p>
        <p className={`${hit} mt-1.5`}><span className="font-semibold">Duplicate disputed</span><Badge>−$380</Badge></p>
      </>
    ),
  },
  {
    title: 'Seen sooner.',
    body: 'Myra watches for cancellations across offices and takes the earliest slot that works for you.',
    cap: ['Waitlist watch', '24/7'],
    visual: (
      <>
        <p className={label}>Dermatology · new patient</p>
        <p className={row}><span>First opening</span><span className={`font-plex ${s.st}`}>Mar 3</span></p>
        <p className={`${hit} flex-wrap`}>
          <span className="font-semibold whitespace-nowrap">Cancellation grabbed</span>
          <span className="flex items-center gap-2 whitespace-nowrap"><span className="font-plex text-claret">Dec 9, 10:30</span><Badge>12 weeks sooner</Badge></span>
        </p>
      </>
    ),
  },
  {
    title: 'Denials, fought for you.',
    body: 'When insurance says no, Myra drafts the appeal, gets your doctor to sign and follows up until there is an answer.',
    cap: ['Appeals', 'we do the paperwork'],
    visual: (
      <>
        <p className={`${step} border-[#efece7] ${s.r1}`}><span>Insurer: claim denied</span><span className="text-stone">Day 0</span></p>
        <p className={`${step} border-[#efece7] ${s.r2}`}><span>Appeal drafted from your policy</span><span className="text-stone">Day 1</span></p>
        <p className={`${step} border-[#efece7] ${s.r3}`}><span>Signed by your doctor, sent</span><span className="text-stone">Day 2</span></p>
        <p className={`${step} ${s.r4} border-claret text-claret`}><span>Approved</span><span>Day 19</span></p>
      </>
    ),
  },
]

export function HomeAfterCase() {
  return (
    <>
      <h2 className="m-0 text-[36px] leading-[1.15] font-medium tracking-[-0.02em]">
        Then Myra keeps working for you.
        <br />
        <span className="text-sand">Every week, not once a year.</span>
      </h2>
      <ul className="m-0 mt-10 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] border-t border-l border-[#dedad4] bg-white p-0">
        {TILES.map((t) => (
          <li key={t.title} className="row-span-3 grid grid-rows-subgrid gap-0 border-r border-b border-[#dedad4]">
            <div aria-hidden="true" className="flex min-h-[220px] flex-col justify-center gap-2 p-5 text-[13px]">{t.visual}</div>
            <p className="m-0 flex justify-between px-4 pb-3 font-plex text-[11px] text-stone"><span>{t.cap[0]}</span><span>{t.cap[1]}</span></p>
            <div className="border-t border-[#dedad4] px-6 pt-5 pb-6">
              <h3 className="m-0 text-[17px] font-semibold">{t.title}</h3>
              <p className="m-0 mt-2 text-sm leading-normal text-stone">{t.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
