const PLANS = [
  {
    name: 'Self-funded plans',
    note: 'Works next to your administrator, broker and network.',
    steps: ['Employee needs surgery', 'Myra finds fair, high-quality care', 'Smaller claim on your plan'],
  },
  {
    name: 'ICHRA employers and platforms',
    note: 'A member benefit for people on high-deductible individual plans.',
    steps: ['Employee on an individual plan', 'Myra runs the case on that plan', 'Less out of pocket'],
  },
]

export function PlanFlows() {
  return (
    <section aria-labelledby="plans-title" className="bg-coal text-paper">
      <div className="mx-auto max-w-[1200px] px-6 py-[104px]">
        <h2 id="plans-title" className="text-[36px] leading-[1.02] font-bold tracking-[-1.5px] sm:text-[52px]">Built for two kinds of plan.</h2>
        <div className="mt-12 flex flex-wrap gap-5">
          {PLANS.map(p => (
            <div key={p.name} className="min-w-0 flex-[1_1_480px] rounded-[18px] border border-[#3a3430] bg-[#1d1a17] p-7">
              <h3 className="text-[26px] font-bold text-[#e39aa3]">{p.name}</h3>
              <ol className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0 sm:flex-row sm:items-stretch">
                {p.steps.map((s, i) => {
                  const last = i === p.steps.length - 1
                  return (
                    <li key={s} className="flex min-w-0 flex-[1_1_0] items-center gap-2.5">
                      <div
                        className={`box-border min-w-0 flex-1 sm:min-h-[88px] rounded-xl px-3.5 py-4 text-[15px] leading-[1.3] font-semibold ${last ? 'bg-claret text-white' : 'bg-[#2a2622] text-paper'}`}
                      >
                        {s}
                      </div>
                      {!last && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8f877e" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="hidden flex-none sm:block">
                          <path d="M4 12h15 M13 6l6 6-6 6" />
                        </svg>
                      )}
                    </li>
                  )
                })}
              </ol>
              <p className="mt-5 text-base text-[#b9b2aa]">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
