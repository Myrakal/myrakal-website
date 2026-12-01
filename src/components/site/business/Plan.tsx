import { Heading } from './Sections'
import styles from './business.module.css'

const CARDS = [
  ['You already pay the claims', "With a self-funded plan, your company pays employees' medical bills directly. A plan administrator processes them, but every dollar comes from your budget."],
  ['The same care costs 5x more in some places', 'A knee MRI in Chicago runs from under $500 to over $2,000 in network. Your plan pays whatever the employee happens to pick.'],
  ['So the savings are in the choice', 'Steer the choice to high-quality, fairly priced care and your claims drop, without cutting benefits.'],
]
const STEPS = [
  ['Employee asks Myra', 'By text or email, for any scan, procedure or prescription.'],
  ['Myra compares options', 'In your network, by quality and price, near home first.'],
  ['They book the best value', 'Myra books it and handles the paperwork.'],
  ['We handle the claim', 'Processed and paid from your plan. No paperwork for anyone.'],
  ['You see the savings', "A report on your schedule, never anyone's health details."],
]
const KEEP = ['your broker', 'your benefits', 'your stop-loss', 'in-network doctors']
const LEDGER = [
  ['Hospital MRI, billed to plan', '$2,400', 'text-stone line-through'],
  ['Marlowe Imaging, billed to plan', '$450', ''],
  ['Plan saves', '$1,950', 'mt-1.5 border-t border-line pt-1.5 font-medium text-claret'],
  ['Employee copay, waived', '$0', 'text-claret'],
]

export function Explained() {
  return (
    <section aria-labelledby="explained" className="mx-auto max-w-[1080px] px-6 pt-16 pb-10 md:pt-[88px]">
      <Heading id="explained" kicker="SELF-FUNDED, EXPLAINED" title="Your plan pays the bill." muted="So the price of every visit is your cost." />
      <div className="mt-10 grid grid-cols-1 divide-y divide-[#dedad4] border border-[#dedad4] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
        {CARDS.map(([title, body], i) => (
          <div key={title} className="px-6 py-7">
            <p className="font-plex text-xs text-claret">0{i + 1}</p>
            <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.01em]">{title}</h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-stone">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function PlanFlow() {
  return (
    <section id="flow" aria-labelledby="flow-title" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pt-12 pb-10">
      <Heading id="flow-title" kicker="HOW IT FITS YOUR PLAN" title="Myra sits in front of every claim." muted="We handle everything after it." />
      <div className="relative mt-10 rounded-[10px] border border-line bg-white px-6 py-8">
        <div aria-hidden="true" className="absolute top-12 right-[calc(1.5rem+(100%-3rem)/10)] left-[calc(1.5rem+(100%-3rem)/10)] hidden h-0.5 bg-line md:block">
          <div className={`h-0.5 bg-claret ${styles.progress}`} />
        </div>
        <ol aria-label="How a claim works" className="relative grid grid-cols-1 gap-6 md:grid-cols-5 md:gap-3">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="flex gap-4 md:flex-col md:items-center md:text-center">
              <span className="flex size-[34px] flex-none items-center justify-center rounded-full bg-claret font-plex text-xs text-white">0{i + 1}</span>
              <div>
                <h3 className="text-[15px] font-semibold">{title}</h3>
                <p className="mt-1 text-[13px] leading-normal text-stone md:mx-auto md:max-w-[180px]">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-dashed border-[#dedad4] pt-4 font-plex text-xs text-stone">
          <span className="text-claret">YOU KEEP →</span>
          {KEEP.map(k => <span key={k}>{k}</span>)}
        </p>
      </div>
    </section>
  )
}

export function Share() {
  return (
    <section aria-labelledby="share" className="mx-auto max-w-[1080px] px-6 pb-16 md:pb-[88px]">
      <div className="flex flex-wrap items-center gap-8 rounded-[10px] border border-line bg-white p-6 md:p-8">
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="font-plex text-xs tracking-[.06em] text-claret">OPTIONAL</p>
          <h2 id="share" className="mt-2.5 text-[26px] font-medium tracking-[-0.02em]">Share the savings with your team.</h2>
          <p className="mt-2.5 text-base leading-relaxed text-[#57514b]">Waive the copay or deductible when someone picks the best-value option Myra found. They save, you save more, and the habit sticks.</p>
        </div>
        <dl className="min-w-0 flex-[1_1_300px] rounded-lg border border-dashed border-[#cfc9c1] p-[18px] font-plex text-[13px] leading-loose">
          {LEDGER.map(([label, value, tone]) => (
            <div key={label} className={`flex justify-between gap-4 ${tone}`}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
