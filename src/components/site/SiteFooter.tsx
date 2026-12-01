import monogram from '@/assets/myrakal-logo-ink.svg'
import wordmark from '@/assets/myrakal-wordmark-claret.svg'
import { HELLO_EMAIL } from '@/lib/contact'

const MAIN = [['How it works', '/#how'], ['What we handle', '/#everything'], ['Index', '/#index'], ['Blog', '/blog'], [HELLO_EMAIL, `mailto:${HELLO_EMAIL}`]] as const
const LEGAL = [['For employers', '/business'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Messaging Terms', '/messaging'], ['Accessibility', '/accessibility']] as const

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1080px] px-6 pt-14 pb-0 text-[13px] text-stone">
      <div className="flex flex-wrap justify-between gap-6">
        <div>
          <img src={monogram.src} alt="Myrakal" className="size-9" />
          <p className="mt-2">Healthcare, as it should be. Chicago, IL.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3">
          <ul className="flex flex-wrap gap-6">
            {MAIN.map(([label, href]) => <li key={href}><a href={href} className="hover:text-coal">{label}</a></li>)}
          </ul>
          <ul className="flex flex-wrap gap-5 text-xs">
            {LEGAL.map(([label, href]) => <li key={href}><a href={href} className="hover:text-coal">{label}</a></li>)}
            <li>© {new Date().getFullYear()} Myrakal Inc.</li>
          </ul>
        </nav>
        <p className="w-full text-xs">Not for emergencies. If you think you may have a medical emergency, call 911.</p>
      </div>
      <img src={wordmark.src} alt="" aria-hidden="true" className="mt-14 block h-auto w-full opacity-90" />
    </footer>
  )
}
