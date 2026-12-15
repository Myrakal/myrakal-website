import type { Metadata } from 'next'

import { Faq } from '@/components/site/business/Faq'
import { BusinessHero } from '@/components/site/business/Hero'
import { ForWho, Pilot } from '@/components/site/business/Plan'
import { Closing } from '@/components/site/business/Sections'
import { SitePage } from '@/components/site/SitePage'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Myrakal for employers | Big procedures, handled',
  description: 'For self-funded plans and ICHRA employers: Myrakal runs employees\' big procedures end to end at fair prices, and you see what every case saved.',
  ...pageMetadata('/business'),
}

export default function Business() {
  return (
    <SitePage>
      <BusinessHero />
      <ForWho />
      <Pilot />
      <Faq />
      <Closing />
    </SitePage>
  )
}
