import { MAILTO } from '@/lib/contact'
import { F, P, dollars, money, poly, series, tagc, type Category } from './data'
import s from './IndexDetail.module.css'

const Label = ({ children }: { children: string }) => (
  <h3 className="flex items-center gap-2.5 font-plex! text-[11px] font-normal tracking-[.08em] text-term-amber"><span>{children}</span><span className="h-px flex-1 bg-term-line" /></h3>
)

export function IndexDetail({ cat, sel }: { cat: Category; sel: number }) {
  const p = P[cat][5][sel]
  const diff = p[3] - p[2]
  const medv = dollars(P[cat][2])
  const ser = series(p, sel)
  const lo = Math.min(...ser, medv) * 0.9
  const hi = Math.max(...ser, medv) * 1.05
  const line = poly(ser, 300, 80, lo, hi)
  const medy = (80 - 4 - ((medv - lo) / (hi - lo)) * 72).toFixed(1)
  const tiles = [
    ['CASH VS YOUR PLAN', diff > 0 ? 'pay cash, save ' + money(diff) : diff < 0 ? 'use plan, save ' + money(-diff) : 'same either way', `cash ${money(p[2])} · plan ${money(p[3])}`, 'text-term-green'],
    ['BILL MATCHED QUOTE', p[4] + '%', p[10] + ' myrakal cases'],
    ['TAKES COUNTEROFFERS', p[7] === 'n/a' ? 'not applicable' : p[7], p[7] === 'n/a' ? 'price is fixed' : 'ask through myra'],
    ['BILLED SEPARATELY', p[6] ? '+' + money(p[6]) : 'nothing extra', p[6] ? 'read, facility or lab fee' : 'all in the price'],
    ['PAYMENT PLAN', p[11], 'arranged by myrakal'],
    ['PRICE ALERT', 'under ' + money(Math.round((p[2] * 0.9) / 10) * 10), 'we text you if it drops', 'text-term-amber'],
  ]
  return (
    <div className="mt-1.5 flex flex-col border-t border-term-line lg:flex-row">
      <div className="min-w-0 p-[18px] lg:flex-[3]">
        <Label>INSIDE THE INDEX · NOT ON GOOGLE</Label>
        <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-3">
          <span className="text-[15px]">{p[0]} <span className="text-xs text-term-dim">{p[1]}</span></span>
          <span className="text-[11px] text-term-dim">price history, 12 months</span>
        </div>
        <svg role="img" aria-label="Price history for the selected provider" viewBox="0 0 300 80" preserveAspectRatio="none" className="mt-2 block h-[110px] w-full">
          <polygon points={`0,80 ${line} 300,80`} className="fill-term-green/10" />
          <polyline points={line} fill="none" className="stroke-term-green" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
          <line x1="0" y1={medy} x2="300" y2={medy} className="stroke-term-amber" strokeDasharray="3 4" strokeWidth=".8" vectorEffect="non-scaling-stroke" />
        </svg>
        <div aria-hidden="true" className="relative h-3.5 text-[10px] text-term-dim">{([['dec', 0], ['mar', 3], ['jun', 6], ['sep', 9], ['nov', 11]] as const).map(([m, i]) => <span key={m} className="absolute" style={{ left: `${(i / 11) * 100}%`, transform: `translateX(-${(i / 11) * 100}%)` }}>{m}</span>)}</div>
        <div className="mt-1.5 text-[11px] text-term-dim"><span className="text-term-green">━</span> this provider <span className="ml-3 text-term-amber">┄</span> chicago median</div>
        <div className="mt-3.5 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2">
          {tiles.map(([k, v, sub, c]) => (
            <div key={k} className="rounded-md border border-term-line bg-[#191715] px-3.5 py-3">
              <div className="text-[10px] tracking-[.06em] text-term-dim">{k}</div>
              <div className={`mt-1.5 text-sm ${c ?? 'text-term-text'}`}>{v}</div>
              <div className="mt-[3px] text-[11px] text-term-dim">{sub}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs">&gt; “{p[9]}” <span className="text-term-dim">· member, booked case</span></p>
      </div>
      <div className="min-w-0 border-t border-term-line bg-[#191715] p-[18px] lg:flex-[2] lg:border-t-0 lg:border-l">
        <Label>LIVE FEED</Label>
        <ul aria-label="Live feed" className="mt-3 flex flex-col text-xs leading-normal">
          {F[cat].map(([t, tag, msg], i) => (
            <li key={cat + i} className={`mt-1.5 ${s.msg}`} style={{ animationDelay: `${i * 0.35}s` }}><span className="text-term-dim">{t}</span> <span className={tagc[tag]}>[{tag.toLowerCase()}]</span> {msg}</li>
          ))}
        </ul>
        <a href={MAILTO.book} className="mt-[18px] block rounded-md bg-term-text px-3.5 py-2.5 text-center text-[13px] font-semibold text-term">book through myra →</a>
      </div>
    </div>
  )
}
