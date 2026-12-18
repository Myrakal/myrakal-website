import type { NextConfig } from 'next'

const offline = [{ source: '/:path((?!_next/static|fonts/|favicon\\.svg).*)*', destination: '/_offline' }]

const config: NextConfig = {
  rewrites: async () => ({ beforeFiles: process.env.NODE_ENV === 'production' ? offline : [], afterFiles: [], fallback: [] }),
}

export default config
