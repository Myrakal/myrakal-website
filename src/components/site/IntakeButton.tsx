'use client'

import posthog from 'posthog-js'
import { type ReactNode, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { IntakeForm } from '@/components/site/IntakeForm'
import type { Procedure } from '@/lib/intake'

type Props = { location: string; procedure?: Procedure; className?: string; children?: ReactNode }

export function IntakeButton({ location, procedure, className, children = 'Ask Myra →' }: Props) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }
  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" onClick={() => (posthog.capture('cta_clicked', { location }), setOpen(true))} className={`cursor-pointer ${className ?? ''}`}>{children}</button>
      {open && createPortal(<IntakeForm procedure={procedure} location={location} onClose={close} />, document.body)}
    </>
  )
}
