import { act, render, screen } from '@testing-library/react'
import { InView } from '@/components/site/quote/InView'

it('starts paused and plays once it scrolls into view', () => {
  let fire: IntersectionObserverCallback = () => {}
  const original = globalThis.IntersectionObserver
  globalThis.IntersectionObserver = class {
    constructor(cb: IntersectionObserverCallback) { fire = cb }
    observe() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver
  render(<InView data-testid="box">x</InView>)
  expect(screen.getByTestId('box')).toHaveAttribute('data-play', 'false')
  act(() => fire([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver))
  expect(screen.getByTestId('box')).toHaveAttribute('data-play', 'true')
  globalThis.IntersectionObserver = original
})
