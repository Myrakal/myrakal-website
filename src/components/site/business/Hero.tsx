import styles from './Hero.module.css'
import { MAILTO } from '@/lib/contact'

function ClaimCard() {
  return (
    <figure aria-labelledby="claim-title" className="m-0 min-w-0 flex-[1_1_420px] overflow-hidden rounded-[14px] bg-white text-coal shadow-[0_40px_80px_rgba(0,0,0,.35)]">
      <figcaption className="flex items-center justify-between border-b border-[#efece7] px-[18px] py-3.5">
        <span id="claim-title" className="text-sm font-semibold">One claim, two ways</span>
        <span className="rounded-full bg-[#f3e6e8] px-2 py-[3px] font-plex text-[10px] text-claret">EXAMPLE</span>
      </figcaption>
      <div className="p-[18px]">
        <p className="m-0 font-plex text-[11px] text-stone">KNEE MRI · EMPLOYEE IN LAKEVIEW · IN NETWORK</p>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-[#efece7] px-3.5 py-3">
          <div>
            <div className="text-[15px] font-semibold">Hospital outpatient</div>
            <div className="text-xs text-stone">Where the referral pointed</div>
          </div>
          <s className={`${styles.strike} font-plex text-base no-underline`}>$2,400</s>
        </div>
        <div className={`${styles.pop} mt-2 flex items-center justify-between gap-3 rounded-lg border-[1.5px] border-claret px-3.5 py-3`}>
          <div>
            <div className="text-[15px] font-semibold">Marlowe Imaging</div>
            <div className="text-xs text-stone">Same scan · higher quality score · 2.1 mi</div>
          </div>
          <span className="font-plex text-base text-claret">$450</span>
        </div>
        <dl className={`${styles.pop2} m-0 mt-3.5 grid grid-cols-2 gap-2 font-plex text-xs`}>
          <div className="rounded-lg bg-[#fbf7f7] p-3">
            <dt className="text-stone">YOUR PLAN SAVES</dt>
            <dd className="m-0 mt-1 text-[22px] text-claret">$1,950</dd>
          </div>
          <div className="rounded-lg bg-[#fbf7f7] p-3">
            <dt className="text-stone">EMPLOYEE PAYS</dt>
            <dd className="m-0 mt-1 text-[22px] text-claret">less too</dd>
          </div>
        </dl>
      </div>
    </figure>
  )
}

export function BusinessHero() {
  return (
    <section aria-labelledby="business-title" className="mt-6 bg-coal text-paper">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-14 px-6 py-14 md:py-[88px]">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#3a3430] px-3 py-1.5 font-plex text-xs">
            <span className="myr-pulse size-1.5 rounded-full bg-[#e0475c]" />
            FOR SELF-FUNDED EMPLOYERS · COMING SOON
          </p>
          <h1 id="business-title" className="mt-6 text-[40px] leading-[1.03] font-medium tracking-[-0.03em] md:text-[56px]">
            Your self-funded health plan, set up and run for you.<br /><span className="text-[#e39aa3]">With Myra built in.</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-lg leading-[1.5] text-[#b9b2aa] md:text-[19px]">We set up and run your health plan, and Myra helps every employee find the best care at the best price. Lower claims come straight back to your company.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAILTO.employers} className="rounded-[10px] bg-claret px-7 py-[18px] text-[17px] font-semibold text-white shadow-[0_6px_18px_rgba(138,28,43,.35)] hover:bg-claret-dark">Join the employer waitlist →</a>
            <a href="#flow" className="rounded-[10px] border-[1.5px] border-white px-7 py-[18px] text-[17px] font-semibold text-white">How it fits your plan</a>
          </div>
        </div>
        <ClaimCard />
      </div>
    </section>
  )
}
