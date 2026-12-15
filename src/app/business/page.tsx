import type { Metadata } from 'next'

import { Faq } from '@/components/site/business/Faq'
import { EmployerHero } from '@/components/site/employer/EmployerHero'
import { PilotTimeline } from '@/components/site/employer/PilotTimeline'
import { PlanFlows } from '@/components/site/employer/PlanFlows'
import { PriceSpread } from '@/components/site/employer/PriceSpread'
import { EmployerClosing, Privacy } from '@/components/site/employer/Privacy'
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
      <EmployerHero />
      <PlanFlows />
      <PriceSpread />
      <PilotTimeline />
      <Privacy />
      <Faq />
      <EmployerClosing />
    </SitePage>
  )
}
