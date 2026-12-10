import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import monogram from '@/assets/myrakal-logo-ink.svg'
import { JsonLd } from '@/components/JsonLd'
import { WhatAiCantTellYou } from '@/components/site/blog/WhatAiCantTellYou'
import { WhyIStartedMyrakal } from '@/components/site/blog/WhyIStartedMyrakal'
import { SitePage } from '@/components/site/SitePage'
import { formatDate, getPost, POSTS, type Post } from '@/lib/blog'
import { MAILTO } from '@/lib/contact'
import { pageMetadata, SITE } from '@/lib/site'
import { ORGANIZATION } from '@/lib/structured-data'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

const BODIES: Record<string, (post: Post) => React.ReactNode> = { 'why-i-started-myrakal': () => <WhyIStartedMyrakal />, 'what-ai-cant-tell-you-about-healthcare-costs': (post) => <WhatAiCantTellYou faq={post.faq ?? []} /> }

export async function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const base = pageMetadata(`/blog/${post.slug}`)
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    ...base,
    openGraph: { ...base.openGraph, type: 'article', publishedTime: post.date, authors: ['Eshaan'] },
  }
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug)
  const body = post && BODIES[post.slug]?.(post)
  if (!post || !body) notFound()
  const url = `${SITE}/blog/${post.slug}`
  const crumb = 'text-stone hover:text-coal'
  return (
    <SitePage>
      <JsonLd
        data={[
          ORGANIZATION,
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.date,
            dateModified: post.date,
            author: { '@type': 'Person', name: 'Eshaan Sood', jobTitle: 'Founder', worksFor: { '@id': `${SITE}/#organization` } },
            publisher: { '@id': `${SITE}/#organization` },
            mainEntityOfPage: url,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
          ...(post.faq ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: post.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) }] : []),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mx-auto max-w-[760px] px-6 pt-10 font-plex text-xs text-stone">
        <a href="/" className={crumb}>Home</a> / <a href="/blog" className={crumb}>Blog</a> / <span aria-current="page" className="text-coal">{post.title}</span>
      </nav>
      <article className="mx-auto max-w-[760px] px-6 pt-7 pb-[88px]">
        <span className="font-plex text-[11px] tracking-[.04em] text-claret uppercase">{post.category}</span>
        <h1 className="mt-3.5 text-[40px] leading-[1.04] font-medium tracking-[-0.03em] md:text-[52px]">{post.title}</h1>
        <p className="mt-4 text-lg leading-normal text-stone md:text-[21px]">{post.description}</p>
        <div className="mt-6 mb-8 flex flex-wrap items-center gap-4 text-sm text-[#57514b]">
          <img src={monogram.src} alt="" className="size-9 rounded-full border border-line bg-white p-1.5" />
          <span>By <strong className="text-coal">Eshaan</strong>, founder</span>
          <span className="font-plex text-xs text-stone">{formatDate(post.date)} · {post.readTime} read</span>
        </div>
        {body}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-[10px] bg-coal p-7 text-paper">
          <div>
            <div className="text-[22px] font-medium">Been putting something off?</div>
            <div className="mt-1.5 text-[#b9b2aa]">Ask Myra what it costs and how to get it done. Comparing is free.</div>
          </div>
          <a href={MAILTO.ask} className="rounded-[10px] bg-white px-[22px] py-3.5 text-base font-semibold text-claret hover:text-claret-dark">Ask Myra →</a>
        </div>
      </article>
    </SitePage>
  )
}
