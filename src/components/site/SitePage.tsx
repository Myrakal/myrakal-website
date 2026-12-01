import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteNav } from '@/components/site/SiteNav'

export function SitePage({ children }: { children: React.ReactNode }) {
  return (
    <div className="myr min-h-screen bg-paper font-tight text-coal">
      <SiteNav />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}
