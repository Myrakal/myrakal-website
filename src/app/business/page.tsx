import type { Metadata } from 'next'

import { Faq } from '@/components/site/business/Faq'
import { BusinessHero } from '@/components/site/business/Hero'
import { Explained, PlanFlow, Share } from '@/components/site/business/Plan'
import { Closing, ForYou } from '@/components/site/business/Sections'
import { SitePage } from '@/components/site/SitePage'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Myrakal for employers | Coming soon',
  description: 'Myrakal for business gives every employee Myra, a healthcare concierge that finds the best care at the best price and handles the bills. Join the employer waitlist.',
  ...pageMetadata('/business'),
}

export default function Business() {
  return (
    <SitePage>
      <BusinessHero />
      <Explained />
      <PlanFlow />
      <ForYou />
      <Share />
      <Faq />
      <Closing />
    </SitePage>
  )
}
