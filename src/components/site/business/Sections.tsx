import { MAILTO } from '@/lib/contact'
import styles from './business.module.css'

const RIBBON = ['Imaging', 'Labs', 'Dental', 'Procedures', 'Prescriptions', 'Bills', 'Appeals', 'Specialists', 'Second opinions', 'Care abroad']
const TEAM = [
  ['Just ask Myra', 'Employees text or email Myra for anything: a scan, a specialist, a refill, a confusing bill. She handles it from intake to exit.'],
  ['Best care, best price', 'Every option passes our quality checks before anyone sees it, and the cheapest good option wins, near home or anywhere.'],
  ['Bills and appeals, done', 'Billing errors caught, denials appealed and refills moved somewhere cheaper, without HR or the employee making a single call.'],
]
const YOU = [
  ['2 weeks', 'from signing to live, for teams of any size'],
  ['0 changes', 'to your health plan, carrier or broker'],
  ['Your call', 'savings reports weekly, monthly or quarterly'],
  ['Private', "you see savings and usage, never anyone's health details"],
]

function Heading({ kicker, title, muted }: { kicker: string; title: string; muted: string }) {
  return (
    <>
      <p className="font-plex text-xs tracking-[.06em] text-claret">{kicker}</p>
      <h2 className="mt-3 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">{title}<br /><span className="text-sand">{muted}</span></h2>
    </>
  )
}

export function Ribbon() {
  const items = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex gap-10">
      {RIBBON.map((item) => <li key={item} className="text-[22px] whitespace-nowrap text-sand">{item}<span aria-hidden="true" className="ml-10 text-claret">✦</span></li>)}
    </ul>
  )
  return (
    <div className="overflow-hidden border-b border-[#dedad4] bg-white">
      <div className={`flex w-max gap-10 py-[22px] ${styles.marq}`}>{items()}{items(true)}</div>
    </div>
  )
}

export function ForTeam() {
  return (
    <section id="coming" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pt-16 pb-10 md:pt-[88px]">
      <Heading kicker="FOR YOUR TEAM" title="A healthcare concierge for every employee." muted="The perk people actually use." />
      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] border border-r-0 border-[#dedad4] bg-white">
        {TEAM.map(([title, body], i) => (
          <div key={title} className="border-r border-b border-[#dedad4] px-6 py-7 last:border-b-0 md:border-b-0">
            <p className="font-plex text-xs text-claret">0{i + 1}</p>
            <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.01em]">{title}</h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-stone">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function ForYou() {
  return (
    <section className="mx-auto max-w-[1080px] px-6 pt-12 pb-16 md:pb-[88px]">
      <Heading kicker="FOR YOU" title="No new plan. No new portal." muted="Just lower costs and happier people." />
      <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
        {YOU.map(([stat, body]) => (
          <li key={stat} className="rounded-lg border border-line bg-white p-6">
            <p className="text-[30px] font-medium tracking-[-0.02em]">{stat}</p>
            <p className="mt-1.5 text-sm leading-normal text-stone">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Closing() {
  return (
    <section aria-labelledby="business-closing" className="mx-auto max-w-[1080px] px-6 pb-16 md:pb-[88px]">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-xl bg-coal px-7 py-12 text-paper md:px-12 md:py-16">
        <div>
          <p className="font-plex text-xs tracking-[.06em] text-[#e39aa3]">LIMITED SPOTS FOR LAUNCH PARTNERS</p>
          <h2 id="business-closing" className="mt-3 text-[32px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">Be one of the first teams on Myrakal.</h2>
          <p className="mt-3 text-lg text-[#b9b2aa]">Chicago employers first. Tell us about your team and we will be in touch.</p>
        </div>
        <a href={MAILTO.employers} className="rounded-[10px] bg-white px-7 py-[18px] text-[17px] font-semibold text-claret">Join the waitlist →</a>
      </div>
    </section>
  )
}
