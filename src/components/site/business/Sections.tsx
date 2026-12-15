import { MAILTO } from '@/lib/contact'

export function Heading({ id, kicker, title, muted }: { id?: string; kicker: string; title: string; muted: string }) {
  return (
    <>
      <p className="font-plex text-xs tracking-[.06em] text-claret">{kicker}</p>
      <h2 id={id} className="mt-3 text-[28px] leading-[1.15] font-medium tracking-[-0.02em] md:text-4xl">{title}<br /><span className="text-sand">{muted}</span></h2>
    </>
  )
}

export function Closing() {
  return (
    <section aria-labelledby="business-closing" className="mx-auto max-w-[1080px] px-6 pb-16 md:pb-[88px]">
      <div className="flex flex-wrap items-center justify-between gap-8 rounded-xl bg-coal px-7 py-12 text-paper md:px-12 md:py-16">
        <div>
          <p className="font-plex text-xs tracking-[.06em] text-[#e39aa3]">A FEW PILOT SPOTS THIS QUARTER</p>
          <h2 id="business-closing" className="mt-3 text-[32px] leading-[1.1] font-medium tracking-[-0.02em] md:text-[40px]">Send us your next big procedure.</h2>
          <p className="mt-3 text-lg text-[#b9b2aa]">Tell us about your plan and we will set up a 60-day pilot.</p>
        </div>
        <a href={MAILTO.employers} className="rounded-[10px] bg-white px-7 py-[18px] text-[17px] font-semibold text-claret">Start a 60-day pilot →</a>
      </div>
    </section>
  )
}
