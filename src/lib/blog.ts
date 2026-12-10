export type Post = {
  slug: string
  title: string
  description: string
  category: string
  date: string
  readTime: string
  author: string
  metaTitle: string
  metaDescription: string
  faq?: [string, string][]
}

export const POSTS: Post[] = [
  {
    slug: 'why-i-started-myrakal',
    title: 'Why I started Myrakal',
    description: "A friend's seizure, a price nobody could tell him, and why healthcare should be as easy as buying candy.",
    category: "Founder's note",
    date: '2026-12-01',
    readTime: '3 min',
    author: 'Eshaan, founder',
    metaTitle: 'Why I started Myrakal: making healthcare as simple as it should be',
    metaDescription: "A friend's seizure, a price nobody could tell him, and why Myrakal is making healthcare in Chicago as easy as buying candy.",
  },
  {
    slug: 'what-ai-cant-tell-you-about-healthcare-costs',
    title: "What AI can't tell you about healthcare costs",
    description: "Most healthcare prices are never published, so AI can't find them. Here's where the real number comes from, and the laws most people never use.",
    category: 'How Myrakal works',
    date: '2026-12-10',
    readTime: '5 min',
    author: 'Eshaan, founder',
    metaTitle: "What AI can't tell you about healthcare costs (2026)",
    metaDescription: "Most healthcare prices are never published, so AI can't find them. How Myrakal gets the real number and uses laws most people never hear about.",
    faq: [
      ['Can ChatGPT or other AI tools tell me what a procedure costs?', "They can repeat prices that have been published, mostly hospital list prices and averages. Most dental offices, surgery centers, med spas and private practices don't publish prices, so AI tools can't see what you'd actually pay there."],
      ['Are hospitals required to post their prices?', "Yes. Federal rules require hospitals to publish their standard charges. Surgery centers and most other providers aren't required to publish prices the same way."],
      ['Is paying cash ever cheaper than using insurance?', "Sometimes, especially before you've met your deductible. Check whether a cash payment counts toward your deductible before you decide."],
      ['What is the Illinois Hospital Uninsured Patient Discount Act?', 'An Illinois law that gives uninsured Illinois residents large discounts on hospital bills based on income, including free care above $150 at urban hospitals for people under 200% of the poverty line. You have to apply.'],
      ['Does Myrakal take money from doctors or hospitals?', 'No. Myrakal never takes money from providers for sending patients to them.'],
    ],
  },
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
