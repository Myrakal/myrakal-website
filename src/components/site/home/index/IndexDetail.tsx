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
    ['TAKES COUNTEROFFERS', p[7], 'ask through myra'],
    ['BILLED SEPARATELY', p[6] ? '+' + money(p[6]) : 'nothing extra', p[6] ? 'read, facility or lab fee' : 'all in the price'],
    ['PAYMENT PLAN', sel % 2 === 0 ? '0% for 6 months' : 'not offered', 'arranged by myrakal'],
    ['PRICE ALERT', 'under ' + money(Math.round((p[2] * 0.9) / 10) * 10), 'we text you if it drops', 'text-term-amber'],
  ]
  return (
    <div className="mt-1.5 flex flex-wrap border-t border-term-line">
      <div className="min-w-0 flex-[3_1_560px] p-[18px]">
        <Label>INSIDE THE INDEX · NOT ON GOOGLE</Label>
        <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-3">
          <span className="text-[15px]">{p[0]} <span className="text-xs text-term-dim">{p[1]}</span></span>
          <span className="text-[11px] text-term-dim">price history, 12 months</span>
        </div>
        <svg role="img" aria-label="Price history for the selected provider" viewBox="0 0 300 80" preserveAspectRatio="none" className="mt-2 block h-[110px] w-full">
          <polygon points={`0,80 ${line} 300,80`} fill="rgba(168,213,178,.10)" />
          <polyline points={line} fill="none" stroke="#A8D5B2" strokeWidth="1.6" />
          <line x1="0" y1={medy} x2="300" y2={medy} stroke="#E3C08A" strokeDasharray="3 4" strokeWidth=".8" />
        </svg>
        <div aria-hidden="true" className="flex justify-between text-[10px] text-term-dim">{['dec', 'mar', 'jun', 'sep', 'nov'].map((m) => <span key={m}>{m}</span>)}</div>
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
      <div className="min-w-0 flex-[2_1_300px] border-l border-term-line bg-[#191715] p-[18px]">
        <Label>LIVE FEED</Label>
        <ul aria-label="Live feed" className="mt-3 flex flex-col text-xs leading-normal">
          {F[cat].map(([t, tag, msg], i) => (
            <li key={cat + i} className={`${s.msg} ${s['m' + (i + 2)]}`}><span className="text-term-dim">{t}</span> <span style={{ color: tagc[tag] }}>[{tag.toLowerCase()}]</span> {msg}</li>
          ))}
        </ul>
        <a href={MAILTO.book} className="mt-[18px] block rounded-md bg-term-text px-3.5 py-2.5 text-center text-[13px] font-semibold text-term">book through myra →</a>
      </div>
    </div>
  )
}
