import { LandingPage } from '@/components/site/LandingPage'
import { QUOTE, landingMetadata } from '@/lib/landing'

export const metadata = landingMetadata(QUOTE)

export default function Quote() {
  return <LandingPage c={QUOTE} />
}
