const P = 'my-4 text-[17px] leading-[1.75] text-[#3e3934] md:text-lg'
const H2 = 'mt-12 mb-2 text-2xl font-medium tracking-[-0.02em] md:text-[26px]'
const LIST = 'my-4 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-[#3e3934] md:text-lg'
const TABLE = 'w-full min-w-[560px] border-collapse text-left text-[15px] leading-[1.5]'
const CAPTION = 'mb-2 text-left font-plex text-[11px] tracking-[.06em] text-claret uppercase'
const CELL = 'border-b border-line px-3 py-2.5 align-top'

const LAWS = [
  ['Illinois Hospital Uninsured Patient Discount Act', 'Uninsured Illinois residents at Illinois hospitals', "Below 200% of the poverty line: free care above $150 at urban hospitals. From 200% to 600%: the price is capped at roughly the hospital's cost plus 35%."],
  ['Illinois Fair Patient Billing Act', 'Uninsured hospital patients', 'Hospitals must screen you for discounts, give you at least 90 days to apply for financial assistance when you may qualify, and offer a payment plan before sending you to collections.'],
  ['Illinois facility fee disclosure (2026)', 'Patients at hospital-owned outpatient clinics', 'Hospitals must tell you if a separate facility fee may apply, so you can ask before you book.'],
  ['Federal nonprofit hospital rules', 'Patients at nonprofit hospitals', 'Every nonprofit hospital must publish a financial assistance policy. Some cover insured patients with large balances too.'],
  ['Federal Good Faith Estimate', 'Uninsured and self-pay patients', 'A written estimate before scheduled care, and a way to dispute a bill that comes in far above it.'],
]

const COMPARE = [
  ['Who pays them', 'You or advertisers', 'The providers they list', 'Your employer or insurer', 'You'],
  ["Prices that aren't published", 'No', 'Only for providers who pay', 'Mostly in-network rates', 'Yes, we ask and confirm'],
  ['Your own out-of-pocket money', 'General advice', 'Only listed providers', 'Usually not their focus', 'Our focus'],
  ['Any provider, in Chicagoland and beyond', "Depends what's online", 'No', 'In-network only', 'Yes'],
  ['Uses state laws and assistance programs', 'Sometimes mentions them', 'No', 'Sometimes', 'On every case'],
  ['Books, pays and checks the bill', 'No', 'Books only', 'Sometimes', 'Yes'],
]

const SOURCES: [string, string?][] = [
  ['Centers for Medicare & Medicaid Services, CY 2026 hospital price transparency changes', 'https://www.cms.gov/newsroom/fact-sheets/cy-2026-opps-ambulatory-surgical-center-final-rule-hospital-price-transparency-policy-changes'],
  ["Becker's ASC Review, What CMS' price transparency overhaul means for ASCs (2026)", 'https://www.beckersasc.com/asc-coding-billing-and-collections/what-cms-price-transparency-overhaul-means-for-ascs/'],
  ['KFF, First look at new hospital price transparency provisions (Oct 2026)', 'https://www.kff.org/health-costs/first-look-at-new-hospital-price-transparency-provisions-some-factors-complicate-price-comparisons/'],
  ['Illinois Hospital Uninsured Patient Discount Act'],
  ['Illinois Fair Patient Billing Act as amended (Public Act 104-0490) and Health Care Facility Fee Transparency Act (Public Act 104-0181)'],
  ['IRS Publication 502, Medical and Dental Expenses', 'https://www.irs.gov/publications/p502'],
  ['CMS, No Surprises Act protections and Good Faith Estimates', 'https://www.cms.gov/nosurprises'],
  ['UIC College of Dentistry patient care; Angel Flight Central'],
]

export function WhatAiCantTellYou({ faq }: { faq: [string, string][] }) {
  return (
    <>
      <p className={P}>Ask an AI assistant what an MRI costs in Chicago and you&apos;ll get an answer in seconds. It will sound confident. It is usually a guess.</p>
      <section aria-label="The quick answer" className="mt-6 rounded-lg border border-l-[3px] border-line border-l-claret bg-white px-6 py-[22px]">
        <div className="font-plex text-[11px] tracking-[.06em] text-claret">THE QUICK ANSWER</div>
        <p className="mt-2.5 text-[17px] leading-[1.6]">AI tools can only repeat prices that someone has published. Most of what people actually pay for care is never published. Hospitals have to post prices, but surgery centers, dental offices, med spas and most independent clinics don&apos;t, and the real price often depends on asking, negotiating and checking the final bill. Myrakal does that work for you, and uses laws and programs most people never hear about to lower what you owe.</p>
        <ul className="mt-3 list-disc pl-5 text-base leading-[1.7] text-[#3e3934]">
          <li>Hospitals are the only providers required by federal rule to post their prices, and those files are hard to compare.</li>
          <li>The price you pay often comes from a phone call, a cash quote or a discount you have to ask for.</li>
          <li>In Illinois, laws can cap or erase a hospital bill for many uninsured patients, but only if someone applies.</li>
        </ul>
      </section>
      <h2 className={H2}>Why can&apos;t AI tell me what my care will cost?</h2>
      <p className={P}>Because the answer usually isn&apos;t written down anywhere it can read. Federal price transparency rules apply to hospitals. Surgery centers are not required to publish prices the way hospitals are. Neither are most dentists, med spas, imaging centers outside hospitals, or doctors in private practice. That covers a large share of the care people pay for themselves: cleanings and crowns, scans, outpatient procedures, cosmetic treatments.</p>
      <p className={P}>Even the prices hospitals do publish are hard to use. They sit in large files, split by insurer and billing code, and the same service can be described differently at different hospitals. A tool that reads those files can tell you what a hospital listed. It can&apos;t tell you what you&apos;ll be charged once the surgeon, the anesthesia and the facility fee are added, or whether the price changes if you pay cash.</p>
      <h2 className={H2}>Where does the real price come from?</h2>
      <p className={P}>From doing the unglamorous work, on every case:</p>
      <ol className="my-4 list-decimal space-y-2 pl-5 text-[17px] leading-[1.7] text-[#3e3934] md:text-lg">
        <li><strong>Asking for a written cash quote</strong> for the full episode of care, not one line item.</li>
        <li><strong>Asking for the self-pay or prompt-pay discount.</strong> Many providers have one. Few mention it.</li>
        <li><strong>Requesting a Good Faith Estimate</strong> if you are uninsured or paying yourself. Federal law entitles you to one before scheduled care.</li>
        <li><strong>Comparing cash against your insurance price.</strong> Before you meet your deductible, cash is sometimes lower.</li>
        <li><strong>Checking the final bill against the quote</strong> and disputing anything that doesn&apos;t match.</li>
      </ol>
      <p className={P}>Every price we confirm goes into the Myrakal Index, a record of what care in Chicagoland actually costs, built from real quotes and real bills rather than list prices.</p>
      <h2 className={H2}>Can laws really lower my medical bill?</h2>
      <p className={P}>Yes, and in Illinois more than most people realize.</p>
      <div tabIndex={0} role="region" aria-label="Laws table" className="my-6 overflow-x-auto">
        <table className={TABLE}>
          <caption className={CAPTION}>Laws and programs that can lower a bill</caption>
          <thead><tr>{['Law or program', 'Who it helps', 'What it can do'].map((h) => <th key={h} scope="col" className={`${CELL} font-semibold`}>{h}</th>)}</tr></thead>
          <tbody>{LAWS.map(([law, who, what]) => <tr key={law}><th scope="row" className={`${CELL} font-medium`}>{law}</th><td className={CELL}>{who}</td><td className={CELL}>{what}</td></tr>)}</tbody>
        </table>
      </div>
      <p className={P}>None of these apply themselves. You have to know they exist, know whether you qualify and file on time. The details matter too: many Illinois insurance protections apply only to plans written in Illinois, not to self-funded employer plans. That&apos;s why one of the first questions Myrakal asks is, &ldquo;Is your plan self-funded, and what state is it written in?&rdquo;</p>
      <h2 className={H2}>What money are people leaving on the table?</h2>
      <ul className={LIST}>
        <li><strong>Teaching clinics.</strong> The UIC College of Dentistry in Chicago treats patients at reduced fees, with students supervised by faculty. It takes longer than a private office, and it can cost far less.</li>
        <li><strong>Pre-tax money.</strong> HSA and FSA dollars can pay for a lot of care, and some travel and lodging for medical care can count as a medical expense under IRS rules.</li>
        <li><strong>Grants and foundations.</strong> Fertility grants, copay foundations and drugmaker assistance programs exist for specific situations, and their funds open and close during the year.</li>
        <li><strong>Free travel for care.</strong> Volunteer programs such as Angel Flight Central fly medically stable patients in the Midwest to treatment at no cost.</li>
      </ul>
      <h2 className={H2}>How is Myrakal different from other price tools?</h2>
      <p className={P}>The simplest way to compare healthcare tools is to ask who pays them.</p>
      <div tabIndex={0} role="region" aria-label="Comparison table" className="my-6 overflow-x-auto">
        <table className={TABLE}>
          <caption className={CAPTION}>How healthcare price tools compare</caption>
          <thead><tr>{['Compared on', 'General AI assistants', 'Price sites paid by providers', 'Employer or insurer navigation', 'Myrakal'].map((h) => <th key={h} scope="col" className={`${CELL} font-semibold`}>{h === 'Compared on' ? <span className="sr-only">{h}</span> : h}</th>)}</tr></thead>
          <tbody>{COMPARE.map(([row, ...cells]) => <tr key={row}><th scope="row" className={`${CELL} font-medium`}>{row}</th>{cells.map((c, i) => <td key={i} className={`${CELL} ${i === 3 ? 'font-semibold text-claret' : ''}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className={P}>Myrakal never takes money from providers for sending you to them. If a provider paid us to show up, we couldn&apos;t honestly tell you when someone else is better or cheaper.</p>
      <h2 className={H2}>What Myrakal doesn&apos;t do</h2>
      <ul className={LIST}>
        <li><strong>We don&apos;t make medical decisions.</strong> Your doctor does. We handle the cost, the booking and the paperwork.</li>
        <li><strong>We&apos;re not insurance.</strong> We help you get the most from the coverage you have, and find the best price for what it doesn&apos;t cover.</li>
        <li><strong>We can&apos;t promise every bill matches the quote.</strong> Providers set their own bills. We check every bill against the quote and dispute what&apos;s wrong, so you don&apos;t have to.</li>
      </ul>
      <p className={P}>If you&apos;ve been putting something off because you don&apos;t know what it will cost, the number you need probably isn&apos;t online. It has to be found, confirmed and checked. Ask Myra what you need. We&apos;ll take it from there.</p>
      <h2 className={H2}>Frequently asked questions</h2>
      {faq.map(([q, a]) => (
        <details key={q} className="border-b border-line py-4">
          <summary className="cursor-pointer text-[17px] font-medium md:text-lg">{q}</summary>
          <p className="mt-2 text-base leading-[1.7] text-[#3e3934]">{a}</p>
        </details>
      ))}
      <h2 className={H2}>Sources</h2>
      <ol className="my-4 list-decimal space-y-1.5 pl-5 text-sm leading-[1.6] text-stone">
        {SOURCES.map(([label, href]) => <li key={label}>{href ? <a href={href} className="underline hover:text-coal">{label}</a> : label}</li>)}
      </ol>
      <p className="mt-6 text-sm text-stone">This article is general information, not medical, legal or financial advice.</p>
    </>
  )
}
