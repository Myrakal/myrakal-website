import { Heading } from './Sections'

const WHO = [
  ['Self-funded plans', 'Your company pays the claims, so the price of every big procedure is your cost. We steer each case to fair, high-quality care and check every bill. Works alongside your current administrator and broker.'],
  ['ICHRA employers and platforms', 'Your people buy their own plans, often with high deductibles. We give them someone who runs their big procedures for them, on their plan, at a fair price. Add it as a member benefit.'],
]
const STEPS = [
  ['Pick the scope', 'Every big procedure, or one type such as dental or orthopedic.'],
  ['Tell your team', 'A one-page note and a link. Live within two weeks.'],
  ['We run every case', 'Coverage, quotes, booking, recovery and the final bill, for each person who reaches out.'],
  ['You see what it saved', "Quoted vs paid for every case. Never anyone's health details."],
]

export function ForWho() {
  return (
    <section aria-labelledby="who" className="mx-auto max-w-[1080px] px-6 pt-16 pb-10 md:pt-[88px]">
      <Heading id="who" kicker="WHO IT'S FOR" title="Built for two kinds of employer." muted="Same service, on the plan you already have." />
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {WHO.map(([title, body]) => (
          <div key={title} className="rounded-lg border border-line bg-white px-6 py-7">
            <h3 className="text-xl font-semibold tracking-[-0.01em]">{title}</h3>
            <p className="mt-2 text-[15px] leading-[1.55] text-stone">{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Pilot() {
  return (
    <section id="pilot" aria-labelledby="pilot-title" className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pt-12 pb-10">
      <Heading id="pilot-title" kicker="HOW A PILOT WORKS" title="Start with 60 days." muted="See the savings before you commit." />
      <ol aria-label="How a pilot works" className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4">
        {STEPS.map(([title, body], i) => (
          <li key={title} className="rounded-lg border border-line bg-white p-6">
            <span className="flex size-[34px] items-center justify-center rounded-full bg-claret font-plex text-xs text-white">0{i + 1}</span>
            <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-normal text-stone">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
