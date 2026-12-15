import { MAILTO } from '@/lib/contact'
import styles from './Employer.module.css'

const CATS = [
  { name: 'Orthopedic', v: '$18,200', w: '100%', d: '.2s' },
  { name: 'Dental', v: '$9,400', w: '52%', d: '.4s' },
  { name: 'Bariatric', v: '$8,800', w: '48%', d: '.6s' },
  { name: 'Imaging', v: '$5,200', w: '29%', d: '.8s' },
]

const STATS = [
  { label: 'Plan saved', value: '$41,600', className: 'flex-[1_1_160px] border-r text-[34px] text-claret' },
  { label: 'Employees saved', value: '$6,300', className: 'flex-[1_1_120px] sm:border-r text-[28px]' },
  { label: 'Cases run', value: '14', className: 'basis-full border-t sm:basis-auto sm:flex-[1_1_100px] sm:border-t-0 text-[28px]' },
]

export function EmployerHero() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pt-12 pb-[104px]">
      <div className="min-w-0 flex-[1_1_440px]">
        <p className="mb-5 text-[15px] text-[#57514b]">For self-funded plans and ICHRA employers</p>
        <h1 className="text-[44px] leading-[0.98] font-extrabold tracking-[-2.4px] sm:text-[68px]">
          Big procedures, handled. Your plan pays less.
        </h1>
        <p className="mt-7 max-w-[460px] text-xl leading-normal text-[#4a443f]">
          Surgeries, implants and other big cases drive your costs. We run each one for your employees, at fair prices.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href={MAILTO.employers} className="rounded-xl bg-claret px-7 py-5 text-lg font-bold text-white no-underline hover:bg-claret-dark">
            Start a 60-day pilot
          </a>
          <span className="max-w-[220px] text-[15px] leading-[1.4] text-[#57514b]">Live in two weeks. Works on the plan you have.</span>
        </div>
      </div>
      <section
        aria-label="Example pilot report"
        className="min-w-0 flex-[1_1_520px] overflow-hidden rounded-[18px] bg-white shadow-[0_1px_0_#e6e2dc,0_30px_70px_rgba(21,18,15,.14)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#efece7] px-6 py-[18px]">
          <span className="font-bold"><span className="mb-1.5 block w-fit rounded-full bg-[#f6e9eb] px-2.5 py-1 text-xs text-claret">Example</span>Pilot report, day 60</span>
          <span className="text-sm text-[#6e6862]">340 employees</span>
        </div>
        <dl className="m-0 flex flex-wrap border-b border-[#efece7]">
          {STATS.map(s => (
            <div key={s.label} className={`border-[#efece7] px-6 py-5 ${s.className}`}>
              <dt className="text-sm text-[#6e6862]">{s.label}</dt>
              <dd className="m-0 mt-1.5 font-extrabold tracking-[-1px]">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-3.5 px-6 py-5">
          <div className="text-sm text-[#6e6862]">Savings by category</div>
          {CATS.map(c => (
            <div key={c.name} className="flex items-center gap-3.5">
              <span className="w-[92px] flex-none text-[15px]">{c.name}</span>
              <div className="h-3.5 flex-1 overflow-hidden rounded bg-[#f4f1ed]">
                <div
                  data-testid="category-bar"
                  className={`${styles.grow} h-full rounded bg-claret`}
                  style={{ width: c.w, animationDelay: c.d }}
                />
              </div>
              <span className="w-[72px] flex-none text-right text-[15px] font-bold">{c.v}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-[#efece7] bg-[#faf8f6] px-6 py-4 text-sm">
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2f6b47" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            No individual health details
          </span>
          <span className="text-[#6e6862]">Employee rating 4.8 of 5</span>
        </div>
      </section>
    </div>
  )
}
