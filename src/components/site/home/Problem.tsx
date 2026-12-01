import styles from './Problem.module.css'

const PRICES = [380, 450, 520, 760, 980, 1250, 1600, 1700, 1980, 2100, 2250, 2400, 2650, 2900]
const LOW = PRICES[0]
const HIGH = PRICES[PRICES.length - 1]
const MEDIAN = 1650
const AXIS = [300, 1000, 2000, 3000]
const LINE_Y = 60
const ROW_GAP = 18
const pos = (v: number) => `${(((v - 300) / 2700) * 100).toFixed(1)}%`

const STATS = [
  ['Lowest', '$380'],
  ['Median', '$1,650'],
  ['Highest', '$2,900'],
]

export function HomeProblem() {
  return (
    <>
      <h2 className="text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-4xl">
        The same care, wildly different prices.
        <br />
        <span className="text-sand">And the price says nothing about quality.</span>
      </h2>
      <div className="mt-10 flex flex-wrap items-center gap-10">
        <figure className="m-0 min-w-0 flex-[3_1_520px] rounded border border-line bg-white">
          <figcaption className="flex justify-between gap-3 border-b border-line px-4 py-3 font-plex text-[11px] text-stone">
            <span>
              <span aria-hidden="true">●</span> Knee MRI · every Chicago price we found
            </span>
            <span className="whitespace-nowrap">Nov 2026</span>
          </figcaption>
          <div className="relative mx-7 mt-7 h-[120px]" role="img" aria-label="14 knee MRI prices in Chicago, from $380 to $2,900">
            <div data-testid="axis-line" className="absolute inset-x-0 h-px -translate-y-1/2 bg-[#dedad4]" style={{ top: `${LINE_Y}px` }} />
            <div data-testid="median-line" className="absolute top-3.5 bottom-3.5 w-px -translate-x-1/2 bg-[#b9b2aa]" style={{ left: pos(MEDIAN) }} />
            <div className="absolute top-0 -translate-x-1/2 font-plex text-[10px] text-stone" style={{ left: pos(MEDIAN) }}>MEDIAN</div>
            {PRICES.map((v, i) => {
              const extreme = v === LOW || v === HIGH
              return (
                <span
                  key={v}
                  data-testid="price-dot"
                  data-value={v}
                  data-extreme={extreme}
                  className={`${styles.dot} absolute size-2.5 rounded-full ${extreme ? 'bg-claret' : 'bg-[#b9b2aa]'}`}
                  style={{
                    left: pos(v),
                    top: `${LINE_Y + ((i % 3) - 1) * ROW_GAP}px`,
                    ['--start' as string]: `${10 + i * 2}%`,
                  }}
                />
              )
            })}
          </div>
          <div aria-hidden="true" className="relative mx-7 mt-4 mb-5 h-4 font-plex text-[11px] text-stone">
            {AXIS.map(v => (
              <span key={v} data-testid="axis-label" className="absolute top-0 -translate-x-1/2 whitespace-nowrap" style={{ left: pos(v) }}>
                ${v.toLocaleString('en-US')}
              </span>
            ))}
          </div>
        </figure>
        <div className="min-w-0 flex-[2_1_300px]">
          <ul aria-label="Knee MRI price range" className="m-0 list-none border-b border-[#dedad4] p-0">
            {STATS.map(([label, value]) => (
              <li key={label} className="flex justify-between border-t border-[#dedad4] py-3.5">
                <span className="text-stone">{label}</span>
                <span className="font-plex">{value}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[15px] leading-[1.55] text-[#57514b]">
            Prices are rarely posted, so most people pay whatever the first office quotes. Comparing means days of phone calls nobody has time for.
          </p>
        </div>
      </div>
    </>
  )
}
