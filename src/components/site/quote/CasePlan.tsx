import { IntakeButton } from '@/components/site/IntakeButton'
import type { Procedure } from '@/lib/intake'

const money = { tag: 'Money', bg: 'bg-[#f6e9eb]', fg: '#8a1c2b', text: 'text-claret' }
const logi = { tag: 'Logistics', bg: 'bg-[#e6efe9]', fg: '#2f6b47', text: 'text-[#2f6b47]' }

const tips = [
  [money, 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z', 'Nonprofit hospitals must offer financial help.', 'Often even if you have insurance.'],
  [money, 'M3 18V8 M3 14h18v4 M21 14v-2a3 3 0 0 0-3-3h-7v5', 'Lodging for care can count as a medical expense.', 'We check what your HSA covers.'],
  [money, 'M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6 M9 12h6', 'Paying cash? Your estimate has teeth.', '$400 over it and you can dispute.'],
  [money, 'M4 21V7l8-4 8 4v14 M9 21v-5h6v5', 'Same surgery, different building.', 'Surgery centers often cost far less.'],
  [logi, 'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6', 'Your old X-rays can save new ones.', 'We move records so you pay once.'],
  [logi, 'M4 5h16v16H4z M4 10h16 M9 3v4 M15 3v4 M10 15l2 2 3-3', 'Cancellation lists move you up.', 'We grab earlier dates when they open.'],
  [logi, 'M5 16h14l-2-6H7z M5 16v3 M19 16v3', 'Sedation means someone drives you home.', 'We line up the ride.'],
  [logi, 'M8 3h8v4H8z M6 5H4v16h16V5h-2 M8 12h8 M8 16h5', 'Time-off forms, filled in.', 'Leave paperwork sent to HR.'],
] as const

const plan = [
  { title: 'Second look at your plan', w: 'w-[70%]', chip: 'Reviewed' },
  { title: 'What insurance will pay', w: 'w-[55%]', chip: '$3,000 covered' },
  { title: 'All-in prices, vetted providers', w: 'w-[80%]', chip: '3 options' },
  { title: 'Payment plans', w: 'w-[45%]', chip: '0% for 12 mo' },
  { title: 'Recovery and follow-up', w: 'w-[60%]', chip: 'Booked' },
]

const h2 = 'm-0 text-[40px] leading-[1.02] font-bold tracking-[-1.5px] md:text-[52px]'

export function LittleKnown() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-[104px] text-coal">
      <h2 className={h2}>Things most people never hear about.</h2>
      <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {tips.map(([t, icon, title, sub]) => (
          <li key={title} className="flex min-w-0 flex-col gap-3.5 rounded-[18px] border border-line bg-white p-6">
            <div className="flex items-center justify-between">
              <span className={`flex size-[46px] items-center justify-center rounded-full ${t.bg}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={t.fg} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
              </span>
              <span className={`text-[13px] font-semibold ${t.text}`}>{t.tag}</span>
            </div>
            <div className="text-[19px] leading-[1.25] font-bold">{title}</div>
            <div className="text-[15px] leading-[1.4] text-[#57514b]">{sub}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function CasePlan() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 py-[104px] text-coal">
      <div className="min-w-0 flex-[1_1_380px]">
        <h2 className={h2}>Your Case Plan, in 24 hours.</h2>
        <p className="m-0 mt-5 text-[19px] leading-[1.5] text-[#4a443f]">Free. One fee only if you book.</p>
        <p className="m-0 mt-7 text-base font-semibold">Never paid by doctors, hospitals or lenders.</p>
      </div>
      <div role="group" aria-label="Example Case Plan" className="min-w-0 flex-[1_1_520px] rotate-[0.8deg] rounded-lg bg-white p-8 shadow-[0_1px_0_#e6e2dc,0_30px_70px_rgba(21,18,15,.12)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-coal pb-3">
          <span className="text-2xl font-extrabold">Case Plan</span>
          <span className="text-sm text-stone">Example, full arch upper</span>
        </div>
        <ul className="m-0 list-none p-0">
          {plan.map((p) => (
            <li key={p.title} className="flex items-center justify-between gap-4 border-b border-[#efece7] py-4">
              <div className="min-w-0 flex-1">
                <div className="text-base font-bold">{p.title}</div>
                <div className={`mt-2 h-1.5 rounded-[3px] bg-[#efece7] ${p.w}`} />
              </div>
              <span className="flex-none rounded-full bg-[#f6e9eb] px-3 py-[7px] text-sm font-bold text-claret">{p.chip}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function QuoteClosing({ page = 'quote', procedure, title = "Holding a quote you're not sure about?", sub = 'A photo of it and your insurance card is all we need.', cta = 'Send your quote', examples = true }: { page?: string; procedure?: Procedure; title?: string; sub?: string; cta?: string; examples?: boolean }) {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pb-[104px]">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-[20px] bg-claret px-6 py-14 text-white md:px-12">
        <div className="max-w-[640px]">
          <h2 className="m-0 text-[34px] leading-[1.05] font-bold tracking-[-1px] md:text-[44px]">{title}</h2>
          <p className="m-0 mt-3.5 text-lg text-[#f3d9dc]">{sub}</p>
        </div>
        <IntakeButton location={`${page}-closing`} procedure={procedure} className="rounded-xl bg-white px-7 py-5 text-lg font-bold text-claret hover:bg-[#f6e9eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          {cta}
        </IntakeButton>
      </div>
      <p className="m-0 mt-7 max-w-[760px] text-sm leading-[1.5] text-stone">
        Myrakal is not a medical or dental provider and is not for emergencies. Your doctor or dentist makes the clinical decisions.{examples && ' Examples shown are illustrative.'}
      </p>
    </section>
  )
}
