import { Dashboard } from '@/components/site/business/Dashboard'
import { MAILTO } from '@/lib/contact'

export function BusinessHero() {
  return (
    <section aria-labelledby="business-title" className="mt-6 bg-coal text-paper">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-14 px-6 py-14 md:py-[88px]">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#3a3430] px-3 py-1.5 font-plex text-xs">
            <span className="myr-pulse size-1.5 rounded-full bg-[#e0475c]" />
            MYRAKAL FOR BUSINESS · COMING SOON
          </p>
          <h1 id="business-title" className="mt-6 text-[40px] leading-[1.02] font-medium tracking-[-0.03em] md:text-6xl">
            Everything Myra does for one person.<br /><span className="text-[#e39aa3]">Now for your whole team.</span>
          </h1>
          <p className="mt-5 max-w-[500px] text-lg leading-[1.45] text-[#b9b2aa] md:text-xl">Every employee gets Myra. Every scan, procedure, refill and bill gets the best care at the best price. You get the savings.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAILTO.employers} className="rounded-[10px] bg-claret px-7 py-[18px] text-[17px] font-semibold text-white shadow-[0_6px_18px_rgba(138,28,43,.35)] hover:bg-claret-dark">Join the employer waitlist →</a>
            <a href="#coming" className="rounded-[10px] border-[1.5px] border-white px-7 py-[18px] text-[17px] font-semibold text-white">See what&apos;s coming</a>
          </div>
        </div>
        <Dashboard />
      </div>
    </section>
  )
}
