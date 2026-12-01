import { fireEvent, render, screen, within } from '@testing-library/react'
import { HomeIndexPreview } from '@/components/site/home/IndexPreview'
import { MAILTO } from '@/lib/contact'

const rows = () => within(screen.getByRole('table')).getAllByRole('row').slice(1)

describe('Myrakal Index preview', () => {
  it('shows the heading and the early access link', () => {
    render(<HomeIndexPreview />)
    expect(screen.getByRole('heading', { level: 2, name: /The Myrakal Index is coming\..*What people actually paid, not what Google guesses\./ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Join the early access list →' })).toHaveAttribute('href', MAILTO.indexEarly)
    expect(screen.getByText('myrakal-index · chicagoland · preview')).toBeInTheDocument()
  })

  it('switches the command, summary and providers when a category tab is clicked', () => {
    render(<HomeIndexPreview />)
    expect(screen.getByText('index mri-knee --plan bcbs-ppo --near 60657')).toBeInTheDocument()
    expect(rows()).toHaveLength(5)
    expect(rows()[0]).toHaveTextContent('Marlowe Imaging')
    expect(screen.getByText('14%')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'labs' }))
    expect(screen.getByRole('button', { name: 'labs' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('index lipid-panel --plan bcbs-ppo --near 60657')).toBeInTheDocument()
    expect(screen.getByText('Metabolic and lipid panel')).toBeInTheDocument()
    expect(rows()[0]).toHaveTextContent('Wellfield Labs')
    expect(screen.queryByText('Marlowe Imaging')).not.toBeInTheDocument()
    expect(screen.getByText('2%')).toBeInTheDocument()
  })

  it('selects a provider row when clicked and stops autoplay', () => {
    render(<HomeIndexPreview />)
    expect(screen.getByText('● autoplay · click to take over')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Marlowe Imaging/ })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(rows()[1])
    expect(screen.getByRole('button', { name: /Ashby MRI Center/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /Marlowe Imaging/ })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('○ manual')).toBeInTheDocument()
  })

  it('masks plan, match, wait and fees and blurs names in the public view', () => {
    render(<HomeIndexPreview />)
    expect(screen.queryAllByText('▒▒▒▒')).toHaveLength(0)
    expect(rows()[0]).toHaveTextContent('$1,180')
    fireEvent.click(screen.getByRole('button', { name: 'public' }))
    expect(screen.getAllByText('▒▒▒▒')).toHaveLength(20)
    expect(rows()[0]).toHaveTextContent('$450')
    expect(rows()[0]).not.toHaveTextContent('$1,180')
    expect(screen.getByText('Marlowe Imaging')).toHaveClass('blur-[5px]')
  })
})
