import { JsonLd } from '@/components/JsonLd'

const FAQ = [
  ['Do we have to switch plans?', 'We set up and run your self-funded plan, claims included, so you have one partner instead of several. Your broker stays involved and your benefits can stay close to what you have today.'],
  ['We are fully insured today. Does this work for us?', 'Many growing teams move from fully insured to level-funded or self-funded to save money. We can walk you and your broker through whether it fits.'],
  ['We are already self-funded. When can we start?', 'At your next plan year. We handle the move so employees barely notice.'],
  ['What do we see?', "Savings, usage and how many people Myra helped, on the schedule you choose. Never an individual's health details."],
  ['What does it cost?', 'Pricing is on request and depends on your team. Join the waitlist and we will walk you through it.'],
  ['Where do you start?', 'Chicago employers first. We are taking a small group of launch partners.'],
]

const FAQ_DATA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
}

export function Faq() {
  return (
    <section aria-labelledby="business-faq" className="mx-auto max-w-[1080px] px-6 pt-12 pb-16 md:pb-[88px]">
      <JsonLd data={FAQ_DATA} />
      <h2 id="business-faq" className="font-plex text-xs tracking-[.06em] text-claret">QUESTIONS FROM HR AND FINANCE</h2>
      <div className="mt-8">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group border-t border-[#dedad4] py-[18px] last:border-b">
            <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              <span>{q}</span>
              <span aria-hidden="true" className="text-[22px] leading-none text-claret transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2.5 max-w-[720px] text-base leading-[1.6] text-[#57514b]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
