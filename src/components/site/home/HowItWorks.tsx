import styles from './HowItWorks.module.css'

const STEPS = ['You ask.', 'You say yes.', 'You show up.']

const TASKS = [
  ['Pulled your insurance benefits', 'Intake'],
  ['Requested records from your doctor', 'Records'],
  ['Called 6 practices for cash prices', 'Pricing'],
  ['Physician reviewed 3 options', 'Review'],
  ['Booked your scan', 'Booking'],
  ['Paid the deposit and filed the forms', 'Booking'],
  ['Scheduled your rides both ways', 'Logistics'],
  ['Checked the final bill line by line', 'Billing'],
  ['Set up follow-up visits and refills', 'Aftercare'],
]

export function HomeHowItWorks() {
  return (
    <div className="flex flex-wrap items-stretch gap-12">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-between gap-8">
        <h2 className="m-0 text-[36px] leading-[1.15] font-medium tracking-[-0.02em]">
          Your part takes a minute.
          <br />
          <span className="text-sand">Everything else is on us.</span>
        </h2>
        <ol aria-label="Your part" className="m-0 flex list-none flex-col p-0">
          {STEPS.map((step, i) => (
            <li key={step} className="flex items-baseline gap-5 border-t border-[#dedad4] py-[18px] last:border-b">
              <span className="font-plex text-[13px] text-claret">0{i + 1}</span>
              <span className="text-[30px] font-medium tracking-[-0.02em]">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="min-w-0 flex-[1_1_460px] overflow-hidden rounded-lg border border-line bg-white">
        <h3 id="myra-work" className="m-0 flex items-center gap-2.5 border-b border-line px-5 py-3.5 text-sm font-semibold">
          <span aria-hidden="true" className="myr-pulse size-2 rounded-full bg-claret" />
          Myra&apos;s work on your knee MRI
        </h3>
        <ul aria-labelledby="myra-work" className="m-0 list-none p-0">
          {TASKS.map(([text, stage], i) => (
            <li key={text} className="flex items-center gap-3.5 border-b border-[#f0ede8] px-5 py-3">
              <span aria-hidden="true" className={`${styles.box} size-4 flex-none rounded border`} style={{ animationDelay: `${(i * 0.7).toFixed(1)}s` }} />
              <span className="flex-1 text-sm">{text}</span>
              <span className="font-plex text-[11px] text-sand">{stage}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-3 bg-[#fbf7f7] px-5 py-3.5 text-claret">
          <span className="text-sm font-semibold">Booked · knee MRI · Thursday 9:00</span>
          <span className="font-plex text-[13px] whitespace-nowrap">$450 all-in</span>
        </div>
      </div>
    </div>
  )
}
