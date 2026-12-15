import Link from 'next/link'

export function Founder() {
  return (
    <section aria-labelledby="founder-title" className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-x-14 gap-y-8 px-6 pt-[104px] text-coal">
      <h2 id="founder-title" className="m-0 min-w-0 flex-[1_1_340px] text-[40px] leading-[1.02] font-bold tracking-[-1.5px] md:text-[52px]">Healthcare, as it should be.</h2>
      <div className="min-w-0 flex-[1_1_520px] text-[19px] leading-[1.55] text-[#4a443f]">
        <p className="m-0">
          What a big procedure costs, and how to get through it, is an opaque bubble. I started Myrakal in Chicago to pop it: real prices, the right coverage moves and every step handled, without trading quality for price.
        </p>
        <p className="m-0 mt-5">We never take money from doctors, hospitals or lenders, so the only side we are on is yours.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-base">
          <span><span className="font-bold text-coal">Eshaan Sood</span>, founder</span>
          <Link href="/blog/why-i-started-myrakal" className="font-semibold text-claret underline underline-offset-4 hover:text-claret-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret">Why I started Myrakal</Link>
        </div>
      </div>
    </section>
  )
}

export function EmployerStrip() {
  return (
    <section aria-labelledby="employer-strip-title" className="mx-auto max-w-[1200px] px-6 pt-[104px]">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-line bg-white px-7 py-8 md:px-10">
        <h2 id="employer-strip-title" className="m-0 max-w-[640px] text-xl leading-snug font-semibold text-coal">Run a self-funded or ICHRA plan? We run your employees&apos; big procedures too.</h2>
        <Link href="/business" className="rounded-xl border-2 border-coal px-6 py-3.5 font-bold text-coal no-underline hover:bg-coal hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret">See Myrakal for employers</Link>
      </div>
    </section>
  )
}
