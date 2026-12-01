import { SitePage } from '@/components/site/SitePage'

export type LegalSection = { title: string; body: React.ReactNode }

type Props = { kicker: string; title: string; lede: string; sections: LegalSection[] }

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

const doc = '[&_a]:text-claret [&_a:hover]:text-[#5e1019] [&_a]:underline [&_li]:my-1.5 [&_:is(p,li)]:text-base [&_:is(p,li)]:leading-[1.65] [&_:is(p,li)]:text-[#3e3934] [&_p+p]:mt-4 [&_strong]:font-semibold [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5'

export function LegalPage({ kicker, title, lede, sections }: Props) {
  return (
    <SitePage>
      <header className="mx-auto max-w-[1080px] px-6 pt-14 pb-10 md:pt-[72px]">
        <p className="font-plex text-xs tracking-[.06em] text-claret">{kicker}</p>
        <h1 className="mt-3.5 text-[38px] leading-[1.05] font-medium tracking-[-0.03em] md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-[640px] text-[19px] leading-normal text-stone">{lede}</p>
        <p className="mt-5 font-plex text-xs text-stone">Last updated December 1, 2026</p>
      </header>
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-start gap-14 px-6 pb-[72px]">
        <nav aria-label="On this page" className="min-w-0 flex-[0_1_220px] border-t border-[#dedad4] pt-3">
          <p className="mb-1.5 font-plex text-[11px] text-stone">ON THIS PAGE</p>
          {sections.map(({ title }) => <a key={title} href={`#${slug(title)}`} className="block py-1.5 text-sm text-[#57514b] hover:text-coal">{title}</a>)}
        </nav>
        <article className={`max-w-[720px] min-w-0 flex-[1_1_560px] ${doc}`}>
          {sections.map(({ title, body }) => (
            <section key={title} id={slug(title)} className="scroll-mt-24">
              <h2 className="mt-10 mb-2.5 text-xl font-semibold tracking-[-0.01em]">{title}</h2>
              {body}
            </section>
          ))}
        </article>
      </div>
    </SitePage>
  )
}
