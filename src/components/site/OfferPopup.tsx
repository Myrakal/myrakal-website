'use client'

import posthog from 'posthog-js'
import { useEffect, useId, useState } from 'react'

import { IntakeButton } from '@/components/site/IntakeButton'

const KEY = 'myr_offer_seen'
const WEEK = 7 * 24 * 60 * 60 * 1000

const seenRecently = () => {
  try {
    const age = Date.now() - Number(localStorage.getItem(KEY) ?? 0)
    return age >= 0 && age < WEEK
  } catch {
    return false
  }
}

const markSeen = () => {
  try {
    localStorage.setItem(KEY, String(Date.now()))
  } catch {}
}

export function OfferPopup() {
  const [state, setState] = useState<'idle' | 'open' | 'closed'>('idle')
  const [trigger, setTrigger] = useState<'timer' | 'exit'>('timer')
  const heading = useId()

  useEffect(() => {
    if (state !== 'idle' || seenRecently()) return
    let due = false
    const show = (t: 'timer' | 'exit') => {
      if (document.visibilityState === 'hidden') return void (due = true)
      if (document.querySelector('[role=dialog]')) return setState('closed')
      markSeen()
      posthog.capture('offer_shown', { trigger: t })
      setTrigger(t)
      setState('open')
    }
    const onVisible = () => due && show('timer')
    const onExit = (e: MouseEvent) => {
      if (e.relatedTarget === null && e.clientY <= 0) show('exit')
    }
    const timer = setTimeout(() => show('timer'), 20_000)
    document.addEventListener('mouseout', onExit)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('mouseout', onExit)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [state])

  const dismiss = () => {
    posthog.capture('offer_dismissed', { trigger })
    setState('closed')
  }

  useEffect(() => {
    if (state !== 'open') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('[aria-modal="true"]')) dismiss()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [state])

  return (
    <div aria-live="polite">
    {state === 'open' && <div role="dialog" aria-labelledby={heading} className="myr-pop fixed inset-x-0 bottom-0 z-40 rounded-t-2xl bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-coal shadow-[0_1px_0_#e6e2dc,0_30px_70px_rgba(21,18,15,.14)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[380px] sm:rounded-2xl">
      <button type="button" onClick={dismiss} aria-label="Close" className="float-right -mt-3 -mr-3 cursor-pointer p-3.5 text-stone hover:text-coal focus-visible:outline-2 focus-visible:outline-claret">
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
      </button>
      <h2 id={heading} className="pr-6 text-[22px] leading-tight font-medium tracking-[-0.02em]">Holding a quote for a big procedure?</h2>
      <p className="mt-2 text-stone">Send it over. We&apos;ll check the price, your coverage and how to pay, free.</p>
      <div className="mt-5">
        <IntakeButton location="offer-popup" className="w-full rounded-xl bg-claret px-6 py-4 font-bold text-white hover:bg-claret-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-claret">Send your quote</IntakeButton>
      </div>
    </div>}
    </div>
  )
}
