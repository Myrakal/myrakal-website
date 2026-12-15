const jargon = [
  ['D6010 x4, D6057 x4, D6058 x4; D7953 bone replacement graft, per site', 'Four implant posts, the connectors and the crowns, plus a bone graft'],
  ['Missing tooth clause: replacement of teeth extracted prior to effective date not eligible', "Teeth pulled before your plan started aren't covered. We check this first."],
  ['Frequency limitation: 1 per 60 months per arch; alternate benefit D2140 applied', 'They pay once every 5 years, and only at the price of a cheaper option'],
  ['OON reimbursement at 80% of UCR; balance billing may apply', 'They pay 80% of what they think is fair. The office can bill you the rest.'],
  ['PA requires 6 mo documented supervised weight management, psych eval, BMI >= 35 w/ comorbidity', 'Your plan wants proof of a diet program and an evaluation before it says yes'],
  ['CARC CO-45: charge exceeds fee schedule / contracted arrangement', "The office billed over the agreed rate. You don't owe the difference."],
]

export function Jargon() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-6 pt-[104px]">
      <div className="min-w-0 flex-[1_1_340px]">
        <h2 className="m-0 text-[40px] leading-[1.02] md:text-[52px] font-bold tracking-[-1.5px]">You don&apos;t need to be a healthcare expert.</h2>
        <p className="mt-5 max-w-[400px] text-lg leading-normal text-[#4a443f]">
          Myra reads the codes, forms and fine print, and tells you what they mean.
        </p>
      </div>
      <dl className="m-0 flex min-w-0 flex-[1_1_600px] flex-col gap-3">
        {jargon.map(([code, plain]) => (
          <div key={code} className="flex flex-wrap items-center gap-3.5">
            <dt className="min-w-0 flex-[1_1_220px] rounded-[10px] bg-[#e9e5df] px-4 py-3.5 font-plex text-sm text-[#57514b]">{code}</dt>
            <dd className="m-0 flex min-w-0 flex-[1_1_296px] items-center gap-3.5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8a1c2b" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" className="flex-none">
                <path d="M4 12h15 M13 6l6 6-6 6" />
              </svg>
              <span className="min-w-0 flex-auto rounded-[10px] border-[1.5px] border-claret bg-white px-4 py-[13px] text-base font-semibold">{plain}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
