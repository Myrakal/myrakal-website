import styles from './Problem.module.css'

const PRICES = [380, 450, 520, 760, 980, 1250, 1400, 1650, 1700, 1980, 2250, 2400, 2650, 2900]
const LOW = PRICES[0]
const HIGH = PRICES[PRICES.length - 1]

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
            <span>● Knee MRI · every Chicago price we found</span>
            <span className="whitespace-nowrap">Nov 2026</span>
          </figcaption>
          <div className="relative mx-7 mt-7 h-[120px]" role="img" aria-label="14 knee MRI prices in Chicago, from $380 to $2,900">
            <div className="absolute inset-x-0 top-[60px] h-px bg-[#dedad4]" />
            <div className="absolute top-3.5 bottom-3.5 left-1/2 w-px bg-[#b9b2aa]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 font-plex text-[10px] text-stone">MEDIAN</div>
            {PRICES.map((v, i) => {
              const extreme = v === LOW || v === HIGH
              return (
                <span
                  key={v}
                  data-testid="price-dot"
                  data-extreme={extreme}
                  className={`${styles.dot} absolute size-2.5 rounded-full ${extreme ? 'bg-claret' : 'bg-[#b9b2aa]'}`}
                  style={{
                    left: `${(((v - 300) / 2700) * 100).toFixed(1)}%`,
                    top: `${54 + ((i % 3) - 1) * 18}px`,
                    animationDelay: `${(0.3 + i * 0.12).toFixed(2)}s`,
                  }}
                />
              )
            })}
          </div>
          <div aria-hidden="true" className="flex justify-between px-7 pt-4 pb-5 font-plex text-[11px] text-stone">
            <span>$300</span>
            <span>$1,000</span>
            <span>$2,000</span>
            <span>$3,000</span>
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
