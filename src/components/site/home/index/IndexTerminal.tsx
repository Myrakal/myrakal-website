'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { MAILTO } from '@/lib/contact'
import { CATS, CMD, P, den, dollars, money, poly, series, tnum, type Category } from './data'
import { IndexDetail } from './IndexDetail'
import s from './IndexTerminal.module.css'

const REDUCED = '(prefers-reduced-motion: reduce)'
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(REDUCED)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
const LOCK = <><span aria-hidden="true">▒▒▒▒</span><span className="sr-only">members only</span></>
const trendColor = (t: string) => (tnum(t) < 0 ? 'text-term-green' : tnum(t) > 0 ? 'text-term-rose' : 'text-term-dim')
const heads = [['PROVIDER', 26], ['CASH', 12], ['ON YOUR PLAN', 14], ['BILL = QUOTE', 12], ['WAIT', 11], ['SURPRISE FEES', 12], ['12-MO TREND', 13]] as const

export function IndexTerminal() {
  const [cat, setCat] = useState<Category>('Imaging')
  const [sel, setSel] = useState(0)
  const [member, setMember] = useState(true)
  const [wanted, setWanted] = useState(true)
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED).matches, () => false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [seen, setSeen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    io.observe(root.current!)
    return () => io.disconnect()
  }, [])
  const auto = wanted && !reduced
  const run = auto && seen && !hover && !focus
  const take = (fn: () => void) => () => { setWanted(false); fn() }
  const selRef = useRef(sel)
  useEffect(() => { selRef.current = sel }, [sel])
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => {
      if (selRef.current < 2) return setSel(selRef.current + 1)
      setSel(0)
      setCat((c) => CATS[(CATS.indexOf(c) + 1) % CATS.length])
    }, 2800)
    return () => clearInterval(id)
  }, [run])
  const [proc, low, med, high, , rows] = P[cat]
  const cmd = `index ${CMD[cat]} --plan bcbs-ppo --near 60657`
  const pos = Math.round(((dollars(med) - dollars(low)) / (dollars(high) - dollars(low))) * 24)
  const ascii = '├' + Array.from({ length: 24 }, (_, i) => (i === pos ? '●' : '─')).join('') + '┤'

  return (
    <div ref={root} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onFocus={() => setFocus(true)} onBlur={(e) => setFocus(e.currentTarget.contains(e.relatedTarget))} className="mt-8 overflow-hidden rounded-xl bg-term font-plex text-[13px] text-term-text shadow-[0_24px_60px_rgba(21,18,15,.14)]">
      <div className="flex flex-wrap items-center gap-2 border-b border-term-line bg-[#191715] px-4 py-2.5 text-[11px] text-term-dim">
        {[0, 1, 2].map((i) => <span key={i} aria-hidden="true" className="size-2.5 rounded-full bg-[#4a4440]" />)}
        <span className="ml-2.5">myrakal-index · chicagoland · preview</span>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <span className={auto ? 'text-term-green' : 'text-term-dim'}>{auto ? '● autoplay · click to take over' : '○ manual'}</span>
          <div className="flex flex-none overflow-hidden rounded-[5px] border border-term-line">
            {['member', 'public'].map((v) => (
              <button key={v} type="button" aria-pressed={member === (v === 'member')} onClick={take(() => setMember(v === 'member'))} className={`cursor-pointer px-2.5 py-1 text-[11px] ${member === (v === 'member') ? 'bg-term-text text-term' : 'text-term-dim'}`}>{v}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-b border-term-line px-[18px] py-3.5">
        <span className="text-term-green">myra@index ~ %</span>
        <span key={cat} className={s.type} style={{ '--w': `${cmd.length}ch`, '--n': cmd.length } as CSSProperties}>{cmd}</span>
        <span aria-hidden="true" className={`h-4 w-2 bg-term-text ${s.blink}`} />
        <div className="ml-auto flex flex-wrap gap-1.5">
          {CATS.map((k) => (
            <button key={k} type="button" aria-pressed={k === cat} onClick={take(() => { setCat(k); setSel(0) })} className={`cursor-pointer rounded border px-2.5 py-[5px] text-xs ${k === cat ? 'border-term-text bg-term-text text-term' : 'border-term-line text-term-dim'}`}>{k.toLowerCase()}</button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-term-line px-[18px] py-3.5 text-xs text-term-dim">
        <span className="text-sm text-term-text">{proc}</span>
        <span>low <span className="text-term-green">{low}</span> <span className="text-term-amber">{ascii}</span> <span className="text-term-text">{high}</span> high</span>
        <span>median <span className="text-term-text">{med}</span></span>
        <span>prior-auth denials on your plan <span className="text-term-rose">{den[cat]}</span></span>
      </div>
      <div className="flex items-center gap-2.5 px-[18px] pt-3.5 pb-1.5 text-[11px] tracking-[.08em] text-term-amber">
        <span>PROVIDERS · SORTED BY BEST VALUE</span><span className="h-px flex-1 bg-term-line" /><span className="whitespace-nowrap text-term-dim sm:hidden">scroll →</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] table-fixed border-collapse text-left">
          <thead>
            <tr className="text-[10px] tracking-[.06em] text-term-dim">
              {heads.map(([h, w], i) => <th key={h} scope="col" style={{ width: `${w}%` }} className={`px-[18px] py-2 font-normal ${i ? 'text-right' : ''}`}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((p, i) => {
              const ser = series(p, i)
              const on = member && i === sel
              const name = <><span aria-hidden="true" className="w-[1ch] text-term-green">{on ? '▸' : ' '}</span><span><span className="block">{member ? p[0] : <span role="img" aria-label="Hidden for members">████████</span>}</span><span className="mt-0.5 block text-[11px] text-term-dim">{p[1]}</span></span></>
              return (
                <tr key={p[0]} onClick={member ? take(() => setSel(i)) : undefined} className={`border-t border-dashed border-term-line text-right ${member ? 'cursor-pointer' : ''} ${on ? 'bg-term-green/7' : ''}`}>
                  <td className="px-[18px] py-[11px] text-left">
                    {member ? <button type="button" aria-pressed={on} className="flex cursor-pointer items-baseline gap-2 text-left">{name}</button> : <div className="flex items-baseline gap-2">{name}</div>}
                  </td>
                  <td className={`px-[18px] ${i ? '' : 'text-term-green'}`}>{money(p[2])}</td>
                  {[money(p[3]), p[4] + '%', p[5] ? p[5] + 'd' : 'same day', p[6] ? '+' + money(p[6]) : 'none'].map((v, j) => (
                    <td key={j} className={`px-[18px] ${!member ? 'text-term-dim' : j < 3 ? '' : p[6] ? 'text-term-rose' : 'text-term-green'}`}>{member ? v : LOCK}</td>
                  ))}
                  <td className={`px-[18px] ${trendColor(p[8])}`}>
                    <svg aria-hidden="true" className="inline align-middle" width="64" height="20" viewBox="0 0 100 24" preserveAspectRatio="none"><polyline points={poly(ser, 100, 24, Math.min(...ser), Math.max(...ser))} fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
                    <span className="ml-2 inline-block w-[38px] text-[11px]">{p[8]}</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {member ? <IndexDetail cat={cat} sel={sel} /> : (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-term-line bg-[#191715] p-[18px]">
          <p className="text-xs text-term-dim">&gt; members see plan prices, bill accuracy, real waits, hidden fees, price history and the live feed.</p>
          <a href={MAILTO.indexAccess} className="rounded-md bg-term-text px-3.5 py-2.5 text-[13px] font-semibold text-term">unlock with myra →</a>
        </div>
      )}
    </div>
  )
}
