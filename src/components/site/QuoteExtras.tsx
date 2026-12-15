'use client'

import { type CSSProperties, useEffect, useRef, useState } from 'react'

import styles from './QuoteExtras.module.css'

const FEED = [
  ['9:12', 'Quote in: full arch, $24,000'],
  ['9:40', 'Insurance checked: $1,500 left, $1,500 more Jan 1'],
  ['1:15', 'Records requested, consult times held'],
  ['4:30', '6 all-in prices and 3 payment plans compared'],
  ['Tue', 'Case Plan ready: lowest $18,900 all-in'],
]
const WHY = [
  ['The money, sorted.', 'Coverage checked, benefits timed, financing compared, every bill checked line by line.'],
  ['The logistics, handled.', 'Every appointment, approval, record and ride booked and tracked. A text before anything is due.'],
  ['Real prices, not estimates.', 'Your quote, checked against what people actually paid.'],
]
const at = (i: number) => ({ '--i': i }) as CSSProperties
const COMPARE = [
  ['Time to your options', 'Weeks of calls', 'Days', '24 hours'],
  ['What it costs you', 'Your time', 'Billed by the hour', 'One fee, shown upfront'],
  ['Insurance, financing and bills handled', 'By you', 'Sometimes', 'Yes'],
  ['Appointments and approvals tracked', 'By you', 'Sometimes', 'Yes, with texts'],
  ['Quote checked against real prices', 'No', 'Sometimes', 'Yes'],
]

export function Feed() {
  const ref = useRef<HTMLElement>(null)
  const [play, setPlay] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setPlay(true), { threshold: 0.4 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <figure ref={ref} aria-labelledby="feed-title" className={`${play ? styles.play : styles.wait} m-0 min-w-0 flex-[1_1_380px] rounded-[14px] border border-line bg-white p-5 shadow-[0_30px_60px_rgba(21,18,15,.12)]`}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-[#efece7] pb-3">
        <span id="feed-title" className="flex items-center gap-2 text-sm font-semibold"><span className="myr-pulse size-1.5 rounded-full bg-claret" />Myra on a case</span>
        <span className="rounded-full bg-[#f3e6e8] px-2 py-[3px] font-plex text-[10px] text-claret">DENTAL IMPLANTS</span>
      </figcaption>
      <ol className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
        {FEED.map(([time, text], i) => (
          <li key={text} style={at(i)} className={`flex gap-3 text-[15px] leading-snug ${styles.step}`}>
            <span className="w-[36px] flex-none pt-0.5 font-plex text-[11px] text-stone">{time}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <p style={at(FEED.length)} className={`mt-4 rounded-lg border border-claret bg-[#fbf7f7] px-3.5 py-2.5 text-[15px] font-semibold text-claret ${styles.step}`}>Needs you: pick an option</p>
    </figure>
  )
}

export function Why() {
  return (
    <section aria-labelledby="why" className="bg-coal text-paper">
      <div className="mx-auto max-w-[1080px] px-6 py-14 md:py-20">
        <h2 id="why" className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">Not another concierge.{' '}<br /><span className="text-[#e39aa3]">Myra handles the money and the logistics. A person checks it.</span></h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {WHY.map(([title, body]) => (
            <div key={title} className={`border-t border-[#3a3430] pt-5 ${styles.reveal}`}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-[#b9b2aa]">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-[#b9b2aa]">A real person checks every plan before it reaches you.</p>
      </div>
    </section>
  )
}

export function Compare() {
  return (
    <section aria-labelledby="compare" className="mx-auto max-w-[1080px] px-6 pb-14">
      <h2 id="compare" className="pb-6 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">How Myrakal compares</h2>
      <table aria-labelledby="compare" className="w-full border-collapse text-left text-[13px] md:text-[15px]">
        <thead>
          <tr><td />{['On your own', 'Patient advocate', 'Myrakal'].map((h, i) => <th key={h} scope="col" className={`px-2 py-3 font-semibold md:px-4 ${i === 2 ? 'rounded-t-lg bg-claret text-white' : ''}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {COMPARE.map(([row, ...cells]) => (
            <tr key={row} className={`border-t border-line ${styles.reveal}`}>
              <th scope="row" className="px-2 py-3.5 font-semibold md:px-4">{row}</th>
              {cells.map((cell, i) => <td key={i} className={`px-2 py-3.5 md:px-4 ${i === 2 ? 'bg-[#f3e6e8] font-semibold text-claret' : 'text-stone'}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
