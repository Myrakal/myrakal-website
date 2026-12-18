import type { NextConfig } from 'next'

const offline = [{ source: '/:path*', destination: '/offline' }]

const config: NextConfig = {
  rewrites: async () => ({ beforeFiles: process.env.NODE_ENV === 'production' ? offline : [], afterFiles: [], fallback: [] }),
}

export default config
