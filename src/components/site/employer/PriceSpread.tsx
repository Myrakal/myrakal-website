const SPREAD = [
  { name: 'Hospital A', v: '$61,000', w: '100%', color: '#15120f' },
  { name: 'Hospital B', v: '$48,000', w: '79%', color: '#15120f' },
  { name: 'Surgery center C', v: '$27,500', w: '45%', color: '#6e6862' },
  { name: 'Surgery center D', v: '$22,000', w: '36%', color: '#8a1c2b' },
]

export function PriceSpread() {
  return (
    <section aria-labelledby="employer-spread" className="mx-auto max-w-[1200px] px-6 pt-20 md:pt-[104px]">
      <h2 id="employer-spread" className="max-w-[860px] text-[36px] leading-[1.02] font-bold tracking-[-1.5px] md:text-[52px]">Same knee replacement, in network. Nearly 3x apart.</h2>
      <div className="mt-10 rounded-[20px] border border-[#e6e2dc] bg-white p-6 md:p-8">
        <ul className="flex flex-col gap-[18px]">
          {SPREAD.map((b) => (
            <li key={b.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 md:grid-cols-[190px_1fr_90px]">
              <span className="text-base font-semibold">{b.name}</span>
              <div className="order-last col-span-2 h-[34px] overflow-hidden rounded-lg bg-[#f4f1ed] md:order-none md:col-span-1">
                <div className="h-full rounded-lg" style={{ background: b.color, width: b.w }} />
              </div>
              <span className="text-right text-xl font-extrabold" style={{ color: b.color }}>{b.v}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-[#4a443f]">Your plan pays whichever one the referral points to. Myra points to the fair one with the strongest results.</p>
      </div>
    </section>
  )
}
