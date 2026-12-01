import { MAILTO } from '@/lib/contact'

const YOU = [
  ['2 weeks', 'from signing to live, for teams of any size'],
  ['1 partner', 'for plan setup, claims, navigation and reports'],
  ['Your call', 'savings reports weekly, monthly or quarterly'],
  ['Private', "you see savings and usage, never anyone's health details"],
]

export function Heading({ id, kicker, title, muted }: { id?: string; kicker: string; title: string; muted: string }) {
  return (
    <>
      <p className="font-plex text-xs tracking-[.06em] text-claret">{kicker}</p>
      <h2 id={id} className="mt-3 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">{title}<br /><span className="text-sand">{muted}</span></h2>
    </>
  )
}

export function ForYou() {
  return (
    <section aria-labelledby="for-you" className="mx-auto max-w-[1080px] px-6 pt-12 pb-10">
      <Heading id="for-you" kicker="FOR YOU" title="Less to manage, not more." muted="Lower claims and a perk people actually use." />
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
