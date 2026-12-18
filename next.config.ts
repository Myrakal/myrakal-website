import type { NextConfig } from 'next'

const config: NextConfig = {
  rewrites: async () => ({ beforeFiles: [{ source: '/:path((?!_next/static|fonts/|favicon\\.svg).*)*', destination: '/_offline' }], afterFiles: [], fallback: [] }),
}

export default config
