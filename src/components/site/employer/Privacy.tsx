import { MAILTO } from '@/lib/contact'

const SEE = ['Plan and employee savings', 'Cases run, by category', 'Employee ratings', 'Quoted vs paid totals']
const NEVER = ['Names', 'Diagnoses and procedures per person', 'Which doctor anyone chose', 'Medical records']

export function Privacy() {
  return (
    <section aria-labelledby="employer-privacy" className="mx-auto max-w-[1200px] px-6 pt-20 md:pt-[104px]">
      <h2 id="employer-privacy" className="text-[36px] leading-[1.02] font-bold tracking-[-1.5px] md:text-[52px]">You see savings. Never health details.</h2>
      <div className="mt-10 flex flex-wrap gap-5">
        <div className="min-w-0 flex-[1_1_440px] rounded-[18px] border border-[#e6e2dc] bg-white p-7">
          <h3 id="employer-see" className="mb-2 text-lg font-bold">In your report</h3>
          <ul aria-labelledby="employer-see">
            {SEE.map((x) => (
              <li key={x} className="flex items-center gap-3 border-b border-[#efece7] py-3 text-base">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2f6b47" strokeWidth="2.5" aria-hidden="true"><path d="M5 12l5 5L20 7" /></svg>
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 flex-[1_1_440px] rounded-[18px] bg-[#ebe7e1] p-7">
          <h3 id="employer-never" className="mb-2 text-lg font-bold">Never shared with you</h3>
          <ul aria-labelledby="employer-never">
            {NEVER.map((x) => (
              <li key={x} className="flex items-center gap-3 border-b border-[#ddd8d1] py-3 text-base text-[#57514b]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8a1c2b" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
                <s>{x}</s>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function EmployerClosing() {
  return (
    <section id="pilot" aria-labelledby="employer-closing" className="mx-auto scroll-mt-24 max-w-[1200px] px-6 py-20 md:py-[104px]">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[20px] bg-claret px-7 py-12 text-white md:px-12 md:py-14">
        <div className="max-w-[640px]">
          <h2 id="employer-closing" className="text-[34px] leading-[1.05] font-bold tracking-[-1px] md:text-[44px]">Send us your next big procedure.</h2>
          <p className="mt-3.5 text-lg text-[#f3d9dc]">Chicago and Illinois employers, plus ICHRA platforms with members here.</p>
        </div>
        <a href={MAILTO.employers} className="rounded-xl bg-white px-7 py-5 text-lg font-bold text-claret">Start a 60-day pilot</a>
      </div>
      <p className="mt-7 max-w-[760px] text-sm leading-[1.5] text-[#6e6862]">We never take money from doctors, hospitals or lenders. Report, company and prices shown are illustrative.</p>
    </section>
  )
}
