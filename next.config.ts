import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Stops `next dev` from writing AGENTS.md; CLAUDE.md is the source of truth.
  agentRules: false,
};

export default nextConfig;
