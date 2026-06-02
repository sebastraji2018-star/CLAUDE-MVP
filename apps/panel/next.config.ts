import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Workspaces TS compilados por Next (monorepo)
  transpilePackages: [
    '@claude-mvp/db',
    '@claude-mvp/shared',
    '@claude-mvp/integrations',
  ],
}

export default nextConfig
