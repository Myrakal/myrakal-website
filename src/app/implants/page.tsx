import { CorridorPage } from '@/components/site/CorridorPage'
import { CORRIDORS, corridorMetadata } from '@/lib/corridors'

export const metadata = corridorMetadata(CORRIDORS.implants)

export default function Implants() {
  return <CorridorPage corridor={CORRIDORS.implants} />
}
