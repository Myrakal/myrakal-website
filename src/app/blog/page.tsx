import type { Metadata } from 'next'

import monogram from '@/assets/myrakal-logo-ink.svg'
import { SitePage } from '@/components/site/SitePage'
import { formatDate, POSTS } from '@/lib/blog'
import { mailto } from '@/lib/contact'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Myrakal Blog | Healthcare prices, bills and insurance in Chicago',
  description: 'Healthcare prices, bills and insurance in Chicago, written from the real quotes and bills Myrakal handles every week.',
  ...pageMetadata('/blog'),
}

export default function Blog() {
  const post = POSTS[0]
  return (
    <SitePage>
      <header className="mx-auto flex max-w-[1080px] flex-wrap items-end justify-between gap-6 px-6 pt-14 pb-8 md:pt-[72px]">
        <div className="max-w-[640px]">
          <div className="font-plex text-xs tracking-[.06em] text-claret">BLOG</div>
          <h1 className="mt-3.5 text-[40px] leading-[1.04] font-medium tracking-[-0.03em] md:text-[52px]">
            What care really costs.<br />
            <span className="text-sand">Written from real cases.</span>
          </h1>
          <p className="mt-4 text-[17px] leading-normal text-stone md:text-[19px]">
            Prices, bills and insurance in Chicago, from the quotes and bills we handle every week. Medical posts are reviewed by a licensed physician.
          </p>
        </div>
        <a href={mailto('Subscribe to the Myrakal blog')} className="rounded-[10px] border-[1.5px] border-coal px-[18px] py-3 text-[15px] font-semibold text-coal hover:bg-coal hover:text-paper">
          Get new posts by email
        </a>
      </header>
      <section aria-label="Posts" className="mx-auto max-w-[1080px] px-6 pb-[88px]">
        <a href={`/blog/${post.slug}`} className="group flex flex-wrap overflow-hidden rounded-xl border border-line bg-white text-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret">
          <div className="flex min-h-[260px] flex-[1_1_380px] flex-col justify-between bg-coal p-7 text-paper md:p-9">
            <img src={monogram.src} alt="" className="size-10 invert" />
            <div className="mt-8 text-2xl leading-[1.25] tracking-[-0.02em] md:text-[28px]">“Everything sits inside an opaque bubble. Myrakal exists to pop it.”</div>
          </div>
          <div className="flex flex-[1_1_420px] flex-col justify-center p-7 md:p-8">
            <span className="font-plex text-[11px] tracking-[.04em] text-claret uppercase">{post.category}</span>
            <h2 className="mt-3 text-[26px] leading-[1.15] font-medium tracking-[-0.02em] group-hover:text-claret group-focus-visible:text-claret md:text-[30px]">{post.title}</h2>
            <p className="mt-3 text-base leading-[1.55] text-stone">{post.description}</p>
            <div className="mt-4 font-plex text-xs text-stone">{formatDate(post.date)} · {post.readTime} read · By {post.author}</div>
          </div>
        </a>
        {POSTS.slice(1).map((p) => (
          <a key={p.slug} href={`/blog/${p.slug}`} className="group mt-6 block rounded-xl border border-line bg-white p-7 text-inherit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret md:p-8">
            <span className="font-plex text-[11px] tracking-[.04em] text-claret uppercase">{p.category}</span>
            <h2 className="mt-3 text-[22px] leading-[1.2] font-medium tracking-[-0.02em] group-hover:text-claret group-focus-visible:text-claret md:text-[26px]">{p.title}</h2>
            <p className="mt-2.5 text-base leading-[1.55] text-stone">{p.description}</p>
            <div className="mt-4 font-plex text-xs text-stone">{formatDate(p.date)} · {p.readTime} read · By {p.author}</div>
          </a>
        ))}
      </section>
    </SitePage>
  )
}
