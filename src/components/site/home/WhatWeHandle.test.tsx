import { render, screen, within } from '@testing-library/react'
import { HomeWhatWeHandle } from '@/components/site/home/WhatWeHandle'
import { MAILTO } from '@/lib/contact'

describe('HomeWhatWeHandle', () => {
  beforeEach(() => render(<HomeWhatWeHandle />))

  it('shows the heading', () => {
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('If it is care, just ask.Same rule every time: best care at the best price.')
  })

  it('lists the nine groups in order', () => {
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Everyday',
      'Specialists',
      'Scans and tests',
      'Procedures',
      'Dental',
      'Mind',
      'Body and recovery',
      'Wellness and aesthetics',
      'Everything around it',
    ])
  })

  it('lists each group as a list of chips', () => {
    const list = screen.getByRole('list', { name: 'Wellness and aesthetics' })
    expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Botox and filler', 'Laser hair removal', 'Peels', 'Microneedling'])
    expect(within(screen.getByRole('list', { name: 'Mind' })).getByText('Therapy')).toBeInTheDocument()
    expect(within(screen.getByRole('list', { name: 'Everyday' })).getByText('Doctor visits')).toBeInTheDocument()
  })

  it('invites anything not on the list', () => {
    expect(screen.getByText(/If it has a price, we can shop it\./)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ask Myra →' })).toHaveAttribute('href', MAILTO.ask)
  })
})
