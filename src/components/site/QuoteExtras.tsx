const FEED = [
  ['Mon 9:12', 'Quote received: full arch, upper, $34,000'],
  ['Mon 9:40', 'Plan checked: $1,500 of dental benefit left this year, $1,500 more on Jan 1'],
  ['Mon 1:15', 'Records requested from your dentist'],
  ['Mon 4:30', '6 all-in prices compared near you'],
  ['Tue 8:30', 'Case Plan ready: 3 vetted options, lowest $27,900 all-in'],
]
const WHY = [
  ['Hours, not weeks.', 'Myra checks coverage, requests records and compares quotes at the same time, so your options come back in 24 hours.'],
  ['Real prices, not estimates.', 'Every quote and final bill we see goes into our price data, so your quote is checked against what people actually paid.'],
  ['Nothing slips.', 'Myra tracks every appointment, approval deadline and bill, and texts you before anything is due.'],
]
const COMPARE = [
  ['Time to your options', 'Weeks of calls', 'Days', '24 hours'],
  ['What it costs you', 'Your time', 'Billed by the hour', 'One fee, shown upfront'],
  ['Quote checked against real prices', 'No', 'Sometimes', 'Yes'],
  ['Every step and bill tracked', 'By you', 'Sometimes', 'Yes, with texts'],
]

export function Feed() {
  return (
    <figure aria-labelledby="feed-title" className="m-0 min-w-0 flex-[1_1_380px] rounded-[14px] border border-line bg-white p-5 shadow-[0_30px_60px_rgba(21,18,15,.12)]">
      <figcaption className="flex items-center justify-between gap-3 border-b border-[#efece7] pb-3">
        <span id="feed-title" className="flex items-center gap-2 text-sm font-semibold"><span className="myr-pulse size-1.5 rounded-full bg-claret" />Myra on a sample case</span>
        <span className="rounded-full bg-[#f3e6e8] px-2 py-[3px] font-plex text-[10px] text-claret">SAMPLE, NOT A REAL PATIENT</span>
      </figcaption>
      <ol className="m-0 mt-3 flex list-none flex-col gap-2.5 p-0">
        {FEED.map(([time, text]) => (
          <li key={time} className="flex gap-3 text-[15px] leading-snug">
            <span className="w-[62px] flex-none pt-0.5 font-plex text-[11px] text-stone">{time}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-lg border border-claret bg-[#fbf7f7] px-3.5 py-2.5 text-[15px] font-semibold text-claret">Needs you: pick an option</p>
    </figure>
  )
}

export function Why() {
  return (
    <section aria-labelledby="why" className="bg-coal text-paper">
      <div className="mx-auto max-w-[1080px] px-6 py-14 md:py-20">
        <h2 id="why" className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">Not another concierge.{' '}<br /><span className="text-[#e39aa3]">Myra does the legwork. A person checks it.</span></h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {WHY.map(([title, body]) => (
            <div key={title} className="border-t border-[#3a3430] pt-5">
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
    <section aria-labelledby="compare" className="mx-auto max-w-[1080px] overflow-x-auto px-6 pb-14">
      <h2 id="compare" className="pb-6 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">How Myrakal compares</h2>
      <table aria-labelledby="compare" className="w-full min-w-[320px] border-collapse text-left text-[13px] md:text-[15px]">
        <thead>
          <tr><td />{['On your own', 'Patient advocate', 'Myrakal'].map((h, i) => <th key={h} scope="col" className={`px-2 py-3 font-semibold md:px-4 ${i === 2 ? 'rounded-t-lg bg-claret text-white' : ''}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {COMPARE.map(([row, ...cells]) => (
            <tr key={row} className="border-t border-line">
              <th scope="row" className="px-2 py-3.5 font-semibold md:px-4">{row}</th>
              {cells.map((cell, i) => <td key={i} className={`px-2 py-3.5 md:px-4 ${i === 2 ? 'bg-[#f3e6e8] font-semibold text-claret' : 'text-stone'}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
