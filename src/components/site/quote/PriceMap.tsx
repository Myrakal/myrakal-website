import type { CSSProperties } from 'react'

import { InView } from '@/components/site/quote/InView'

import styles from './Charts.module.css'

const COAL = '#15120f'
const SAND = '#6e6862'
const CLARET = '#8a1c2b'
const PINS: [number, number, number, number, string, string, string][] = [
  [725, 195, 739, 196, COAL, '$2,900', 'Streeterville'],
  [700, 255, 714, 122, COAL, '$2,400', 'Loop'],
  [765, 372, 779, 163, COAL, '$1,900', 'Hyde Park'],
  [690, 48, 704, 155, SAND, '$1,650', 'Evanston'],
  [190, 95, 204, 171, SAND, '$1,100', 'Schaumburg'],
  [630, 206, 469, 147, CLARET, '$450', 'West Loop'],
  [515, 250, 363, 138, CLARET, '$380', 'Oak Park'],
  [165, 388, 179, 155, CLARET, '$520', 'Naperville'],
]
const ROADS = ['M700 240 L420 170 L190 95', 'M700 240 L515 250 L40 262', 'M700 240 L430 330 L165 388', 'M700 240 L705 130 L690 20', 'M700 240 L765 372 L800 455']
const LEGEND = [
  ['bg-coal', 'Hospital outpatient'],
  ['bg-stone', 'Mid-priced'],
  ['bg-claret', 'Same scan, vetted imaging center'],
]
const font = 'Inter Tight, sans-serif'

export function PriceMap() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 pt-[104px]">
      <h2 className="m-0 max-w-[900px] text-[40px] leading-[1.02] md:text-[52px] font-bold tracking-[-1.5px]">Same knee MRI. $380 to $2,900 across Chicagoland.</h2>
      <InView className="mt-10 overflow-hidden rounded-[20px] border border-line bg-white">
        <svg viewBox="0 0 1100 460" className="block h-auto w-full" role="img" aria-label="Map of Chicagoland with knee MRI prices: hospitals in Streeterville, the Loop and Hyde Park charge $1,900 to $2,900, while imaging centers in Oak Park, the West Loop and Naperville charge $380 to $520">
          <rect width="1100" height="460" fill="#f8f6f3" />
          <path d="M770 0 C745 70 728 140 742 205 C752 255 770 320 812 460 L1100 460 L1100 0 Z" fill="#dde6ee" />
          <text x="930" y="240" fontSize="16" fontFamily={font} fill="#4d6478" fontWeight="600">Lake Michigan</text>
          <g stroke="#e3ded7" strokeWidth="6" fill="none" strokeLinecap="round">
            {ROADS.map((d) => <path key={d} d={d} />)}
          </g>
          <g>
            {PINS.map(([cx, cy, x, w, c, price, name], i) => (
              <g key={name} className={styles.pin} style={{ '--i': i } as CSSProperties}>
                <circle cx={cx} cy={cy} r="9" fill={c} stroke="#fff" strokeWidth="3" />
                <rect x={x} y={cy - 15} width={w} height="30" rx="15" fill={c} />
                <text x={x + 12} y={cy + 5} fontSize="14" fontFamily={font} fill="#fff"><tspan fontWeight="800">{price}</tspan><tspan dx="8" fontWeight="500">{name}</tspan></text>
              </g>
            ))}
          </g>
        </svg>
        <ul className="m-0 grid list-none grid-cols-2 gap-2 border-t border-[#efece7] p-4 md:hidden">
          {PINS.map(([, , , , c, price, name]) => <li key={name} className="flex items-center gap-2 text-[15px]"><span className="size-2.5 flex-none rounded-full" style={{ background: c }} /><b>{price}</b>{name}</li>)}
        </ul>
        <div className="flex flex-wrap gap-x-7 gap-y-3 border-t border-[#efece7] px-6 py-[18px] text-[15px] text-[#4a443f]">
          {LEGEND.map(([bg, label]) => <span key={label} className="flex items-center gap-2"><span className={`size-3 rounded-full ${bg}`} />{label}</span>)}
          <span className="ml-auto font-semibold text-coal">Myra checks quality, not just price.</span>
        </div>
      </InView>
    </section>
  )
}
