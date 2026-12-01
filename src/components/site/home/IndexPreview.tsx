import { MAILTO } from '@/lib/contact'
import { IndexTerminal } from './index/IndexTerminal'

export function HomeIndexPreview() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[30px] leading-[1.15] font-medium tracking-[-0.02em] sm:text-4xl">
          The Myrakal Index is coming.{' '}<span className="block text-sand">What people actually paid, not what Google guesses.</span>
        </h2>
        <a href={MAILTO.indexEarly} className="text-[15px] font-semibold text-claret hover:text-claret-dark">Join the early access list →</a>
      </div>
      <IndexTerminal />
    </>
  )
}
