import styles from './Approach.module.css'

const PROVIDERS = [[12, 48], [18, 30], [26, 48], [31, 18], [46, 70], [52, 58], [63, 76], [70, 52], [76, 35], [82, 68], [93, 80], [22, 82], [30, 90], [36, 76]]
const PICKS = new Set(['22,82', '30,90', '36,76'])

const CHECKS = [
  ['Licensed and board-certified', 'Every doctor and facility is checked before they show up as an option.'],
  ['Accredited facilities', 'Surgery centers and imaging sites meet recognized accreditation standards.'],
  ['Real patient reviews', 'Read from real patients, not the practice website.'],
  ['Reviewed by a physician', 'A licensed doctor looks over your options before you see them.'],
  ['Close and soon', 'Drive time and the next open appointment count too.'],
]

export function HomeApproach() {
  return (
    <>
      <h2 className="text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-4xl">
        So we find the best care at the best price.
        <br />
        <span className="text-sand">Not one or the other.</span>
      </h2>
      <div className="mt-10 flex flex-wrap items-stretch gap-10">
        <figure className="m-0 flex min-w-0 flex-[3_1_520px] flex-col rounded border border-line bg-white">
          <figcaption className="flex justify-between gap-3 border-b border-line px-4 py-3 font-plex text-[11px] text-stone">
            <span><span aria-hidden="true">● </span>Knee MRI providers · quality vs price</span>
            <span className="whitespace-nowrap">Nov 2026</span>
          </figcaption>
          <div
            role="img"
            aria-label="14 knee MRI providers by quality and price. 3 are high quality and low price."
            className="relative mt-6 mr-6 mb-2 ml-12 h-[340px] border-b border-l border-[#cfc9c1]"
          >
            <div className={`${styles.zone} absolute top-0 left-0 h-[45%] w-[42%] border-[1.5px] border-dashed border-claret bg-claret/5`}>
              <div className="absolute right-2.5 bottom-2 left-2.5 font-plex text-[10px] leading-tight text-claret sm:top-2 sm:bottom-auto sm:text-[11px]">BEST CARE · BEST PRICE</div>
            </div>
            {PROVIDERS.map(([x, y]) => {
              const pick = PICKS.has(`${x},${y}`)
              return (
                <span
                  key={`${x},${y}`}
                  data-testid="provider-dot"
                  data-pick={pick}
                  className={`absolute -translate-x-1/2 translate-y-1/2 rounded-full ${pick ? `${styles.pick} size-3.5 bg-claret` : 'size-2.5 bg-[#c9c2ba]'}`}
                  style={{ left: `${x}%`, bottom: `${y}%` }}
                />
              )
            })}
            <div className="absolute right-3 bottom-2.5 max-w-[45%] text-right font-plex text-[10px] leading-tight text-stone sm:max-w-none sm:text-[11px]">Expensive, not better</div>
            <div className="absolute bottom-2.5 left-3 max-w-[45%] font-plex text-[10px] leading-tight text-stone sm:max-w-none sm:text-[11px]">Cheap, with tradeoffs</div>
            <div className="absolute top-1/2 -left-10 -rotate-90 font-plex text-[11px] whitespace-nowrap text-stone">QUALITY ↑</div>
          </div>
          <div aria-hidden="true" className="flex justify-between pr-6 pb-4 pl-12 font-plex text-[11px] text-stone">
            <span>Lower price</span>
            <span>PRICE →</span>
            <span>Higher price</span>
          </div>
        </figure>
        <div className="min-w-0 flex-[2_1_320px]">
          <p className="mb-5 text-base leading-[1.55] text-[#57514b]">
            Finding the cheapest option is easy. We look for care that is both excellent and fairly priced, and we only bring you options that pass every check.
          </p>
          <ul aria-label="Checks every option passes" className="m-0 list-none p-0">
            {CHECKS.map(([title, body]) => (
              <li key={title} className="flex gap-3 border-t border-[#dedad4] py-3.5">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 flex-none text-claret">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                <div>
                  <h3 className="text-[15px] font-semibold">{title}</h3>
                  <p className="mt-0.5 text-[13px] leading-[1.5] text-stone">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
