import type { Metadata } from 'next'

import { Faq } from '@/components/site/business/Faq'
import { BusinessHero } from '@/components/site/business/Hero'
import { Explained, PlanFlow, Share } from '@/components/site/business/Plan'
import { Closing, ForYou } from '@/components/site/business/Sections'
import { SitePage } from '@/components/site/SitePage'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Myrakal for self-funded employers | Coming soon',
  description: 'Myrakal sets up and runs your self-funded health plan, with care navigation built in so every claim goes to the best care at the best price. Join the waitlist.',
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
