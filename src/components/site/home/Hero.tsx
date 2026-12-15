import type { ReactNode } from 'react'
import monogram from '@/assets/myrakal-logo-ink.svg'
import { IntakeButton } from '@/components/site/IntakeButton'
import s from './Hero.module.css'

const SUMMARY = 'Text conversation with Myra: a patient says the hospital quoted $2,400 for a knee MRI. Myra finds Marlowe Imaging for $450 and Ashby MRI Center for $520, then books Marlowe for Thursday at 9:00, saving $1,950.'

const OPTIONS = [
  { name: 'Marlowe Imaging', meta: '2.1 mi · Thursday', price: '$450' },
  { name: 'Ashby MRI Center', meta: '4.8 mi · Monday', price: '$520' },
]

const bubble = 'rounded-[18px] px-[13px] py-2 text-[15px] leading-[1.35]'

function Msg({ step, me, wide, children }: { step: number; me?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`${s.msg} ${s[`m${step}`]} ${me ? 'self-end' : 'self-start'} ${wide ? 'max-w-[86%]' : 'max-w-[78%]'}`}>
      {children}
    </div>
  )
}

function Mine({ step, children }: { step: number; children: ReactNode }) {
  return <Msg step={step} me><div className={`${bubble} bg-[#0a84ff] text-white`}>{children}</div></Msg>
}

function Theirs({ step, children }: { step: number; children: ReactNode }) {
  return <Msg step={step}><div className={`${bubble} bg-[#e9e9eb] text-black`}>{children}</div></Msg>
}

function Typing({ step }: { step: number }) {
  return (
    <div className={`${s.typing} ${s[`t${step}`]} self-start`}>
      <div className="flex gap-1 rounded-[18px] bg-[#e9e9eb] px-3.5 py-[11px]">
        {[0, 1, 2].map((i) => <span key={i} className={`${s.dot} size-[7px] rounded-full bg-[#8e8e93]`} />)}
      </div>
    </div>
  )
}

function Phone() {
  return (
    <div role="img" aria-label={SUMMARY} className={`${s.im} box-border h-[680px] w-[350px] max-w-full rounded-[56px] bg-coal p-3 shadow-[0_40px_80px_rgba(21,18,15,.18),inset_0_0_0_1px_#3a3430]`}>
      <div data-testid="thread" aria-hidden="true" className="relative flex size-full flex-col overflow-hidden rounded-[44px] bg-white">
        <div className="absolute top-[11px] left-1/2 h-7 w-24 -translate-x-1/2 rounded-[20px] bg-coal" />
        <div className="flex flex-col items-center gap-1 border-b border-[#e5e5ea] bg-[#f7f7f7] px-4 pt-[52px] pb-2.5">
          <img src={monogram.src} alt="" className="box-border size-12 rounded-full border border-[#e5e5ea] bg-paper p-[9px]" />
          <div className="text-xs text-black">Myra <span className="text-[#8e8e93]">›</span></div>
        </div>
        <div className={`relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden px-3 py-3.5 ${s.thread}`}>
          <div className="flex-none text-center text-[11px] text-[#8e8e93]">iMessage<br />Today 8:12 AM</div>
          <Mine step={1}>My doctor ordered a knee MRI. The hospital quoted $2,400. Can you do better?</Mine>
          <Typing step={1} />
          <Theirs step={2}>On it. Checking every imaging center within 10 miles of you.</Theirs>
          <Typing step={2} />
          <Msg step={3} wide>
            <div className="overflow-hidden rounded-[18px] bg-[#e9e9eb] text-black">
              <div className="px-3 py-[9px] text-[13px] text-[#3c3c43]">2 options passed every check:</div>
              {OPTIONS.map((o) => (
                <div key={o.name} className="flex items-center justify-between gap-2.5 border-t border-[#dadadf] px-3 py-[9px] text-sm">
                  <div>
                    <div className="font-semibold">{o.name}</div>
                    <div className="text-xs text-[#6c6c70]">{o.meta}</div>
                  </div>
                  <span className="font-semibold">{o.price}</span>
                </div>
              ))}
            </div>
          </Msg>
          <Typing step={3} />
          <Theirs step={4}>Marlowe has Thursday at 9:00, all-in. Want it?</Theirs>
          <Mine step={5}>Yes please!</Mine>
          <Typing step={4} />
          <Theirs step={6}>Booked ✓ You save $1,950. I will text you the address Wednesday.</Theirs>
        </div>
        <div className="flex items-center gap-2 px-3 pt-2 pb-[26px]">
          <span className="flex size-[30px] flex-none items-center justify-center rounded-full bg-[#e9e9eb] text-xl text-[#8e8e93]">+</span>
          <div className="flex-1 rounded-[18px] border border-[#d1d1d6] px-3 py-[7px] text-sm text-[#c7c7cc]">iMessage</div>
        </div>
      </div>
    </div>
  )
}

export function HomeHero() {
  return (
    <section className="mx-auto flex max-w-[1080px] flex-wrap items-center gap-14 px-6 pt-24 pb-[72px]">
      <div className="min-w-0 flex-[1_1_460px]">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#dedad4] bg-white px-3 py-1.5 font-plex text-xs text-[#57514b]">
          <span className="myr-pulse size-1.5 rounded-full bg-claret" />
          Now booking in Chicagoland
        </div>
        <h1 className="mt-6 text-[48px] md:text-[60px] leading-[1.02] font-medium tracking-[-0.03em]">Healthcare,<br /> as it should be.</h1>
        <p className="mt-5 max-w-[480px] text-[22px] leading-[1.4] tracking-[-0.01em] text-stone">Real prices from Chicago doctors we work with directly. Just ask, and we handle everything from intake to your last follow-up.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <IntakeButton location="hero" className="rounded-[10px] bg-claret px-7 py-[18px] text-[17px] font-semibold text-white shadow-[0_6px_18px_rgba(138,28,43,.28)] transition-colors hover:bg-claret-dark" />
          <a href="/#how" className="rounded-[10px] border-[1.5px] border-coal bg-white px-7 py-[18px] text-[17px] font-semibold text-coal">See how it works</a>
        </div>
        <p className="mt-5 font-plex text-xs tracking-[.02em] text-stone">
          MRIs, dental, therapy, Botox and more. <a href="/#everything" className="text-claret underline underline-offset-2 hover:text-claret-dark focus-visible:outline-2 focus-visible:outline-claret">See everything we handle ↓</a>
        </p>
      </div>
      <div className="flex min-w-0 flex-[1_1_420px] justify-center">
        <Phone />
      </div>
    </section>
  )
}
