import { IntakeButton } from '@/components/site/IntakeButton'
import { Compare, Feed, Why } from '@/components/site/QuoteExtras'
import { SitePage } from '@/components/site/SitePage'
import type { Landing } from '@/lib/landing'

const PRIMARY = 'rounded-[10px] bg-claret px-7 py-[18px] text-[17px] font-semibold text-white shadow-[0_6px_18px_rgba(138,28,43,.28)] transition-colors hover:bg-claret-dark'
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret'
const H2 = 'text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl'

export function LandingPage({ c }: { c: Landing }) {
  const location = `${c.path.slice(1)}-page`
  return (
    <SitePage>
      <section className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-12 px-6 pt-20 pb-14 md:pt-24">
        <div className="min-w-0 flex-[1_1_460px]">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#dedad4] bg-white px-3 py-1.5 font-plex text-xs text-[#57514b]">
          <span className="size-1.5 rounded-full bg-claret" />Now booking in Chicagoland
        </p>
        <h1 className="mt-6 text-[40px] leading-[1.05] font-medium tracking-[-0.03em] md:text-[52px]">{c.h1}</h1>
        <p className="mt-5 max-w-[620px] text-xl leading-[1.45] text-stone">{c.sub}</p>
        <IntakeButton location={location} procedure={c.procedure} className={`mt-8 ${PRIMARY} ${FOCUS}`}>{c.cta}</IntakeButton>
        <p className="mt-4 max-w-[520px] text-sm text-stone">Comparing is free. Myra does the legwork, so instead of paying an advocate by the hour you pay one fee, only when you book, always shown separately from the {c.provider} price.</p>
        </div>
        <Feed />
      </section>
      <Why />
      <section aria-labelledby="how" className="mx-auto max-w-[1080px] px-6 pt-14 pb-14">
        <h2 id="how" className={H2}>How it works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {c.steps.map(([title, body], i) => (
            <li key={title} className="rounded-lg border border-line bg-white p-6">
              <p className="font-plex text-xs text-claret">Step {i + 1}</p>
              <p className="mt-2 text-lg font-semibold">{title}</p>
              <p className="mt-1.5 leading-normal text-stone">{body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-dashed border-[#cfc9c1] p-6">
          <div className="max-w-[640px]">
            <h3 className="text-lg font-semibold">{c.keep[0]}</h3>
            <p className="mt-1.5 text-stone">{c.keep[1]}</p>
          </div>
          <IntakeButton location={`${location}-keep`} procedure={c.procedure} className={`font-semibold text-claret hover:text-claret-dark ${FOCUS}`}>Get logistics help →</IntakeButton>
        </div>
      </section>
      <Compare />
      <section aria-labelledby="handle" className="mx-auto max-w-[1080px] px-6 pb-14">
        <h2 id="handle" className={H2}>What we handle</h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {c.handle.map((item) => <li key={item} className="rounded-lg border border-line bg-white px-5 py-4">{item}</li>)}
        </ul>
        <p className="mt-6 max-w-[720px] text-sm text-stone">{c.trust}</p>
      </section>
      <section className="mx-auto max-w-[1080px] px-6 pb-16 md:pb-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-xl bg-coal px-7 py-12 text-paper md:px-12">
          <div>
            <h2 className="font-tight text-3xl font-medium tracking-[-0.02em] md:text-4xl">Send it over. We&apos;ll take it from here.</h2>
            {c.proof && <p className="mt-3 text-lg text-[#b9b2aa]">{c.proof}</p>}
          </div>
          <IntakeButton location={`${location}-closing`} procedure={c.procedure} className="rounded-[10px] bg-white px-7 py-[18px] text-[17px] font-semibold text-claret hover:bg-[#f3e6e8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{c.cta}</IntakeButton>
        </div>
      </section>
    </SitePage>
  )
}
