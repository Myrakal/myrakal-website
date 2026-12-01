import type { Metadata } from 'next'

export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.myrakal.com'

export const DESCRIPTION =
  'Myrakal is a healthcare concierge in Chicago. Ask Myra what you need and we find the best care at the best price, book it and handle the bills. Comparing is free, and we never take money from providers.'

export function pageMetadata(path: string): Pick<Metadata, 'alternates' | 'openGraph'> {
  return {
    alternates: { canonical: path },
    openGraph: { url: path, siteName: 'Myrakal', type: 'website', locale: 'en_US' },
  }
}
