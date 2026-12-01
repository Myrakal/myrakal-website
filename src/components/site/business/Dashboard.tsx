import monogram from '@/assets/myrakal-logo-ink.svg'
import styles from './business.module.css'

const STATS = [['SAVED THIS MONTH', '$68,400', 'text-claret'], ['CASES HANDLED', '42', ''], ['TEAM USING MYRA', '71%', '']] as const
const BARS = [['jun', 28], ['jul', 40], ['aug', 52], ['sep', 66], ['oct', 84], ['nov', 104]] as const
const FEED = [
  ['Knee MRI moved from hospital to imaging center', '−$1,950'],
  ['Duplicate lab charge disputed', '−$380'],
  ['Refill moved to mail order for 3 employees', '−$1,240/yr'],
  ['Dental implant booked at in-network price', '−$2,900'],
] as const

export function Dashboard() {
  return (
    <div className="min-w-0 flex-[1_1_440px] overflow-hidden rounded-[14px] bg-white text-coal shadow-[0_40px_80px_rgba(0,0,0,.35)]">
      <div className="flex items-center justify-between border-b border-[#efece7] px-[18px] py-3.5">
        <div className="flex items-center gap-2.5">
          <img src={monogram.src} alt="" className="size-6" />
          <span className="text-sm font-semibold">Halden Logistics · 140 people</span>
        </div>
        <span className="rounded-full bg-[#f3e6e8] px-2 py-[3px] font-plex text-[10px] text-claret">PREVIEW</span>
      </div>
      <dl className="grid grid-cols-3 border-b border-[#efece7]">
        {STATS.map(([label, value, tone]) => (
          <div key={label} className="border-r border-[#efece7] px-3 py-3.5 last:border-r-0 md:px-[18px]">
            <dt className="font-plex text-[10px] text-stone">{label}</dt>
            <dd className={`mt-1 text-xl font-medium md:text-2xl ${tone}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="px-[18px] pt-4 pb-1.5">
        <p className="font-plex text-[10px] text-stone">SAVINGS BY MONTH</p>
        <div aria-hidden="true" className="mt-2.5 flex h-[130px] gap-2.5">
          {BARS.map(([month, h], i) => (
            <div key={month} className="flex flex-1 flex-col items-center justify-end gap-1.5">
              <div className={`w-full rounded-t ${styles.bar} ${i === BARS.length - 1 ? 'bg-claret' : 'bg-[#e3ded7]'}`} style={{ '--h': `${h}px`, animationDelay: `${i * 0.15}s` } as React.CSSProperties} />
              <span className="font-plex text-[10px] text-stone">{month}</span>
            </div>
          ))}
        </div>
      </div>
      <ul className="px-[18px] pt-2 pb-3">
        <li className="mb-1 flex items-center gap-2 font-plex text-[10px] text-stone">
          <span className="myr-pulse size-1.5 rounded-full bg-claret" />
          THIS WEEK · NO NAMES, NO HEALTH DETAILS
        </li>
        {FEED.map(([text, amount]) => (
          <li key={text} className={`flex justify-between gap-3 border-t border-[#f0ede8] py-2.5 text-[13px] ${styles.feed}`}>
            <span>{text}</span>
            <span className="font-plex whitespace-nowrap text-claret">{amount}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
