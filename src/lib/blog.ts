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
]

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
