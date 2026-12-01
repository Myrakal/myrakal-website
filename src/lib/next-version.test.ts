import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const version = (path: string) => JSON.parse(readFileSync(join(process.cwd(), path), 'utf8')).version as string
const atLeast = (v: string, min: number[]) => {
  const parts = v.split('.').map(Number)
  for (let i = 0; i < min.length; i++) if (parts[i] !== min[i]) return parts[i] > min[i]
  return true
}

describe('next.js version', () => {
  it('is patched against the 16.4.4 security advisories', () => {
    expect(atLeast(version('node_modules/next/package.json'), [16, 4, 5])).toBe(true)
  })
})
