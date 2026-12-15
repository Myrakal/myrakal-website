import type { Metadata } from 'next'

export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.myrakal.com'

export const DESCRIPTION =
  'Myrakal runs big procedures end to end in Chicago: coverage, real prices, payment plans, booking and every bill. Free to compare.'

export function pageMetadata(path: string): Pick<Metadata, 'alternates' | 'openGraph'> {
  return {
    alternates: { canonical: path },
    openGraph: { url: path, siteName: 'Myrakal', type: 'website', locale: 'en_US' },
  }
}
