import { InView } from '@/components/site/quote/InView'

import styles from './Myra.module.css'

const icons = {
  doc: 'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M9 12l2 2 4-4',
  phone: 'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z',
  chart: 'M4 20V10 M10 20V4 M16 20v-7 M21 20H3',
  card: 'M3 6h18v12H3z M3 10h18 M7 15h4',
  cal: 'M4 5h16v16H4z M4 10h16 M9 3v4 M15 3v4',
}

const tasks: [keyof typeof icons, string, string, string][] = [
  ['doc', 'Read your treatment plan', 'Photo you sent', '11 line items'],
  ['shield', 'Check your dental benefits', 'Insurer portal', '$1,500 left this year'],
  ['phone', 'Get X-rays and records', 'Call to the office', 'Records received'],
  ['chart', 'Compare all-in prices', '14 Chicago offices', '3 vetted options'],
  ['card', 'Compare payment plans', '3 lenders', '0%, no back interest'],
  ['cal', 'Hold consult times', '2 offices', 'Tue 9:30 or Thu 2:00'],
]

export function MyraTasks() {
  return (
    <section id="how" aria-labelledby="myra-title" className="scroll-mt-24 bg-coal text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 py-[104px]">
        <div className="min-w-0 flex-[1_1_340px]">
          <h2 id="myra-title" className="m-0 text-[40px] leading-[1.02] md:text-[52px] font-bold tracking-[-1.5px]">Myra works your whole case at once.</h2>
          <p className="mt-5 max-w-[380px] text-lg leading-normal text-[#b9b2aa]">
            Portals, phone calls and price data in parallel. A person checks it before it reaches you.
          </p>
        </div>
        <InView className="min-w-0 flex-[1_1_600px] overflow-hidden rounded-[18px] border border-[#3a3430] bg-[#1d1a17]">
          <div className="flex items-center justify-between gap-3 border-b border-[#3a3430] px-5 py-4">
            <span className="flex items-center gap-2.5 font-semibold">
              <span className={`${styles.live} size-2 rounded-full bg-[#7fc29b]`} />
              Myra on your case
            </span>
            <span className="text-sm text-[#8f877e]">6 tasks, 1 day</span>
          </div>
          <ol className="m-0 list-none p-0">
            {tasks.map(([icon, task, src, done], n) => (
              <li key={task} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#2a2622] px-5 py-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e39aa3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
                  <path d={icons[icon]} />
                </svg>
                <div className="min-w-0 flex-[1_1_200px]">
                  <div className="flex flex-wrap justify-between gap-3">
                    <span className="font-semibold">{task}</span>
                    <span className="text-sm text-[#8f877e]">{src}</span>
                  </div>
                  <div className="mt-2.5 h-[5px] overflow-hidden rounded-[3px] bg-[#2e2a26]">
                    <div className={styles.bar} style={{ animationDelay: `${0.3 + n * 0.5}s` }} />
                  </div>
                </div>
                <span className={`${styles.pop} basis-full pl-[38px] text-sm sm:basis-auto sm:min-w-[170px] sm:flex-none sm:pl-0 sm:text-right font-semibold text-[#7fc29b]`} style={{ animationDelay: `${1.9 + n * 0.5}s` }}>
                  {done}
                </span>
              </li>
            ))}
          </ol>
          <div className="flex items-center gap-2.5 px-5 py-4 text-[15px] text-paper">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7fc29b" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12l5 5L20 7" />
            </svg>
            Reviewed by a person. Case Plan sent.
          </div>
        </InView>
      </div>
    </section>
  )
}
