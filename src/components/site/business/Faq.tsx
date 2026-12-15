import { JsonLd } from '@/components/JsonLd'

const FAQ = [
  ['Do we have to change our plan?', 'No. On a self-funded plan, your administrator, broker and network stay the same. With ICHRA, employees keep the individual plans they chose, and we work alongside your ICHRA platform.'],
  ['What do we see?', "Quoted vs paid for every case, total savings and how employees rated it. Never an individual's health details."],
  ['What does it cost?', 'The pilot is priced per case and agreed upfront. We never take money from doctors, hospitals or other providers.'],
  ['Where do you start?', 'Chicago and Illinois employers first, plus ICHRA platforms with members here.'],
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
      <p className="font-plex text-xs tracking-[.06em] text-claret">QUESTIONS</p>
      <h2 id="business-faq" className="mt-3 text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-4xl">
        What teams ask first.
        <br />
        <span className="text-sand">Short answers, no fine print.</span>
      </h2>
      <div className="mt-8">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group border-t border-[#dedad4] py-[18px] last:border-b">
            <summary className="flex cursor-pointer list-none justify-between gap-4 text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret [&::-webkit-details-marker]:hidden">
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
