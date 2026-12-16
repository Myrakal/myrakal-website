'use client'

import posthog from 'posthog-js'
import { type ComponentProps, type FormEvent, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react'

import { FORMSPREE_ENDPOINT, HELLO_EMAIL } from '@/lib/contact'
import { PAGE_PROCEDURE, PROCEDURES, type Procedure } from '@/lib/intake'
import { readFbclid, readUtm } from '@/lib/utm'

const HOLDING = ['A treatment plan', 'A quote', 'An insurance denial', 'A surgery date', 'Nothing yet']
const SOURCES = ['Google or another search engine', 'An AI assistant', 'Reddit', 'Facebook group', 'Instagram or TikTok', 'My dentist or doctor', 'A friend or family member', 'Other']
const FIELD = 'w-full rounded-[10px] border border-line bg-white px-3.5 py-3 text-base text-coal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-claret'
const FOCUSABLE = 'a[href], button, input:not([tabindex="-1"]), select'

function Choice({ options, ...props }: { options: readonly string[] } & ComponentProps<'select'>) {
  return <select {...props}><option value="" disabled={props.required}>Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
}

function Field({ label, id, wide, children }: { label: string; id: string; wide?: boolean; children: ReactNode }) {
  return <div className={`flex flex-col gap-1.5 ${wide ? 'sm:col-span-2' : ''}`}><label htmlFor={id} className="text-sm font-semibold">{label}</label>{children}</div>
}

export function IntakeForm({ procedure, location, onClose }: { procedure?: Procedure; location: string; onClose: () => void }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const dialog = useRef<HTMLDivElement>(null)
  const first = useRef<HTMLSelectElement>(null)
  const done = useRef<HTMLButtonElement>(null)
  const downOnBackdrop = useRef(false)
  const uid = useId()
  const f = (name: string) => ({ id: uid + name, name, className: FIELD })
  const close = () => status !== 'sending' && onClose()

  useEffect(() => {
    posthog.capture('intake_opened', { location })
    first.current?.focus()
    const { overflow, paddingRight } = document.body.style
    document.body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px`
    document.body.style.overflow = 'hidden'
    return () => void Object.assign(document.body.style, { overflow, paddingRight })
  }, [location])

  useEffect(() => {
    if (status === 'success') done.current?.focus()
  }, [status])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') return close()
    if (e.key !== 'Tab' || !dialog.current) return
    const items = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
    const edge = items[e.shiftKey ? 0 : items.length - 1]
    if (document.activeElement === edge) {
      e.preventDefault()
      items[e.shiftKey ? items.length - 1 : 0].focus()
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return
    const fields = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const utm = readUtm()
    setStatus('sending')
    try {
      const body = JSON.stringify({ ...fields, ...utm, location, page: window.location.pathname, _subject: 'New intake from myrakal.com' })
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body })
      setStatus(res.ok ? 'success' : 'error')
      if (!res.ok) return
      posthog.capture('intake_submitted', { location, qualified: fields.holding !== 'Nothing yet', ...utm })
      const click = readFbclid()
      if (fields._gotcha || !click.fbclid) return
      const lead = { ...click, eventId: `${Date.now()}-${Math.random().toString(36).slice(2)}` }
      fetch('/api/lead', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead) }).catch(() => {})
    } catch {
      setStatus('error')
    }
  }

  return (
    <div onPointerDown={(e) => (downOnBackdrop.current = e.target === e.currentTarget)} onClick={(e) => downOnBackdrop.current && e.target === e.currentTarget && close()} onKeyDown={onKeyDown} className="fixed inset-0 z-[100] flex items-end justify-center bg-coal/60 sm:items-center sm:p-4">
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby={uid + 'title'} tabIndex={-1} className="max-h-[92dvh] outline-none w-full max-w-xl overflow-y-auto rounded-t-2xl bg-paper p-6 text-coal sm:rounded-2xl sm:p-8">
        <button type="button" onClick={close} aria-label="Close" className="float-right -mt-2 -mr-2 cursor-pointer p-2 text-2xl leading-none text-stone">×</button>
        <h2 id={uid + 'title'} className="font-tight text-[28px] leading-tight font-medium tracking-[-0.02em]">Tell us about your procedure</h2>
        <p className="mt-2 text-stone">Comparing is free. You only pay when we book.</p>
        {status === 'success' ? (
          <div className="mt-6">
            <p role="status" className="text-lg">Got it. We&apos;ll text or call you soon, usually within a few hours.</p>
            <button ref={done} type="button" onClick={onClose} className="mt-6 cursor-pointer rounded-[10px] bg-claret px-6 py-3 font-semibold text-white">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="What procedure?" id={uid + 'procedure'} wide><Choice ref={first} {...f('procedure')} options={PROCEDURES} required defaultValue={procedure ?? PAGE_PROCEDURE[window.location.pathname] ?? ''} /></Field>
            <Field label="What do you have so far?" id={uid + 'holding'} wide><Choice {...f('holding')} options={HOLDING} required defaultValue="" /></Field>
            <Field label="Rough price (optional)" id={uid + 'price'}><input {...f('price')} inputMode="decimal" placeholder="$25,000" /></Field>
            <Field label="Zip code" id={uid + 'zip'}><input {...f('zip')} required inputMode="numeric" pattern="\d{5}" maxLength={5} autoComplete="postal-code" /></Field>
            <Field label="Insurance (optional)" id={uid + 'insurance'} wide><input {...f('insurance')} placeholder="Plan name, or none" /></Field>
            <Field label="Name" id={uid + 'name'}><input {...f('name')} required autoComplete="name" /></Field>
            <Field label="Phone" id={uid + 'phone'}><input {...f('phone')} type="tel" required autoComplete="tel" /></Field>
            <Field label="Email (optional)" id={uid + 'email'} wide><input {...f('email')} type="email" autoComplete="email" /></Field>
            <Field label="How did you hear about us? (optional)" id={uid + 'source'} wide><Choice {...f('source')} options={SOURCES} defaultValue="" /></Field>
            <div aria-hidden="true" className="sr-only"><input name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" /></div>
            {status === 'error' && <p role="alert" className="text-sm sm:col-span-2">Something went wrong. Please try again, or email <a href={`mailto:${HELLO_EMAIL}`} className="underline">{HELLO_EMAIL}</a>.</p>}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
              <a href={`mailto:${HELLO_EMAIL}`} className="text-sm text-stone underline underline-offset-2">Or email us</a>
              <div className="flex gap-2">
                <button type="button" onClick={close} className="cursor-pointer rounded-[10px] px-4 py-3 font-semibold text-stone">Cancel</button>
                <button type="submit" aria-disabled={status === 'sending'} className="cursor-pointer rounded-[10px] bg-claret px-7 py-3 font-semibold text-white hover:bg-claret-dark aria-disabled:opacity-60">{status === 'sending' ? 'Sending...' : 'Send'}</button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
