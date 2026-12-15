import type { Metadata } from 'next'

import { JsonLd } from '@/components/JsonLd'
import { EmployerStrip, Founder } from '@/components/site/home/Founder'
import { OfferPopup } from '@/components/site/OfferPopup'
import { CasePlan, LittleKnown, QuoteClosing } from '@/components/site/quote/CasePlan'
import { Jargon } from '@/components/site/quote/Jargon'
import { MyraTasks } from '@/components/site/quote/MyraTasks'
import { PriceMap } from '@/components/site/quote/PriceMap'
import { QuoteHero } from '@/components/site/quote/QuoteHero'
import { SavingsCharts } from '@/components/site/quote/SavingsCharts'
import { SitePage } from '@/components/site/SitePage'
import { DESCRIPTION, pageMetadata } from '@/lib/site'
import { ORGANIZATION, WEBSITE } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Myrakal | Big procedures, handled, in Chicago',
  description: DESCRIPTION,
  ...pageMetadata('/'),
}

export default function Home() {
  return (
    <SitePage>
      <JsonLd data={[ORGANIZATION, WEBSITE]} />
      <QuoteHero page="home" title="Big procedures, handled. The money and the logistics, end to end." />
      <MyraTasks />
      <Jargon />
      <PriceMap />
      <SavingsCharts />
      <LittleKnown />
      <CasePlan />
      <Founder />
      <EmployerStrip />
      <div className="pt-[104px]"><QuoteClosing page="home" /></div>
      <OfferPopup />
    </SitePage>
  )
}
