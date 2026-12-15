'use client'

import { type ComponentProps, useEffect, useRef, useState } from 'react'

export function InView(props: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.3 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div {...props} ref={ref} data-play={on} />
}
