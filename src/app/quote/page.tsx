import type { Metadata } from 'next'

import { CasePlan, LittleKnown, QuoteClosing } from '@/components/site/quote/CasePlan'
import { Jargon } from '@/components/site/quote/Jargon'
import { MyraTasks } from '@/components/site/quote/MyraTasks'
import { PriceMap } from '@/components/site/quote/PriceMap'
import { QuoteHero } from '@/components/site/quote/QuoteHero'
import { SavingsCharts } from '@/components/site/quote/SavingsCharts'
import { OfferPopup } from '@/components/site/OfferPopup'
import { SitePage } from '@/components/site/SitePage'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Got a quote for a big procedure? | Myrakal',
  description: 'Got a quote for implants, weight loss surgery or another big procedure? Myrakal handles the money and the logistics, from coverage and financing to every bill.',
  robots: { index: false },
  ...pageMetadata('/quote'),
}

export default function Quote() {
  return (
    <SitePage>
      <QuoteHero />
      <MyraTasks />
      <Jargon />
      <PriceMap />
      <SavingsCharts />
      <LittleKnown />
      <CasePlan />
      <QuoteClosing />
      <OfferPopup />
    </SitePage>
  )
}
