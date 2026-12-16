import { CorridorPage } from '@/components/site/CorridorPage'
import { CORRIDORS, corridorMetadata } from '@/lib/corridors'

export const metadata = corridorMetadata(CORRIDORS.bariatric)

export default function Bariatric() {
  return <CorridorPage corridor={CORRIDORS.bariatric} />
}
