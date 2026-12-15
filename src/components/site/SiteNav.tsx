import monogram from '@/assets/myrakal-logo-ink.svg'
import wordmark from '@/assets/myrakal-wordmark-ink.svg'
import { IntakeButton } from '@/components/site/IntakeButton'

const link = 'text-[#57514b] hover:text-coal'

export function SiteNav() {
  return (
    <div className="sticky top-2 z-50 flex justify-center px-2 pt-2 min-[400px]:px-3 md:top-3 md:px-6 md:pt-3">
      <nav aria-label="Main" className="flex w-full max-w-[1080px] items-center justify-between gap-2 min-[400px]:gap-4 rounded-[10px] border border-line bg-white py-1.5 pr-1.5 pl-3 shadow-[0_4px_12px_rgba(21,18,15,.06)] md:rounded-xl md:py-2.5 md:pr-3 md:pl-5 md:shadow-[0_8px_24px_rgba(21,18,15,.06)]">
        <a href="/" aria-label="Myrakal home" className="flex items-center gap-2.5">
          <img src={monogram.src} alt="" className="size-[30px] flex-none" />
          <img src={wordmark.src} alt="" className="hidden h-[17px] w-auto md:block" />
        </a>
        <div className="flex items-center gap-3 text-[13px] min-[400px]:gap-3.5 whitespace-nowrap md:gap-7 md:text-sm">
          <a href="/#how" className={`hidden md:inline ${link}`}>How it works</a>
          <a href="/#cases" className={`hidden md:inline ${link}`}>Cases we run</a>
          <a href="/blog" className={link}>Blog</a>
          <a href="/business" aria-label="For employers" className={link}><span className="hidden md:inline">For e</span><span className="md:hidden">E</span>mployers</a>
        </div>
        <IntakeButton location="nav" className="rounded-[10px] bg-claret px-3 py-2 text-[13px] whitespace-nowrap min-[400px]:px-3.5 min-[400px]:text-sm font-semibold text-white hover:bg-claret-dark md:px-5 md:py-3 md:text-[15px] md:shadow-[0_6px_18px_rgba(138,28,43,.28)]" />
      </nav>
    </div>
  )
}
