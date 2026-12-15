const PILOT = [
  { when: 'Week 0', title: 'Pick the scope', body: 'Every big procedure, or one type like dental.' },
  { when: 'Week 2', title: 'Go live', body: 'A one-page note and a link for your team.' },
  { when: 'Days 1 to 60', title: 'We run every case', body: 'Coverage, prices, booking and the final bill.' },
  { when: 'Day 60', title: 'See what it saved', body: 'Quoted vs paid, case by case.' },
]

export function PilotTimeline() {
  return (
    <section id="pilot-steps" aria-labelledby="employer-pilot-steps" className="mx-auto scroll-mt-24 max-w-[1200px] px-6 pt-20 md:pt-[104px]">
      <h2 id="employer-pilot-steps" className="text-[36px] leading-[1.02] font-bold tracking-[-1.5px] md:text-[52px]">A 60-day pilot.</h2>
      <div className="relative mt-14">
        <div aria-hidden="true" className="absolute inset-x-0 top-[17px] h-0.5 bg-[#ddd8d1]" />
        <ol className="relative flex flex-wrap gap-6">
          {PILOT.map((t, i) => (
            <li key={t.title} className="min-w-0 flex-[1_1_220px]">
              <span className="flex size-9 items-center justify-center rounded-full bg-claret text-[15px] font-bold text-white shadow-[0_0_0_6px_#f4f3f0]">{i + 1}</span>
              <div className="mt-[18px] text-sm font-bold text-claret">{t.when}</div>
              <div className="mt-1 text-xl font-bold">{t.title}</div>
              <div className="mt-1.5 text-[15px] leading-[1.45] text-[#57514b]">{t.body}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
