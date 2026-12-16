/** @type {import('next').NextConfig} */

const redirects = require('./redirects');
const publicPagePaths = require('./src/libs/publicPagePaths.cjs');
const { PHASE_PRODUCTION_BUILD } = require('next/constants');

const nextConfig = {
  reactStrictMode: false,

  experimental: {
    // Rebuild routes on Windows dev restarts instead of reusing stale Turbopack entries.
    turbopackFileSystemCacheForDev: process.platform !== 'win32',
  },

  async redirects() {
    // Next removes trailing slashes before matching these legacy paths.
    // Keep one rule for both spellings so a slash-only entry still resolves.
    const routes = new Map();
    for (const rule of redirects) {
      const source = rule.source.replace(/\/$/, '') || '/';
      if (!routes.has(source)) routes.set(source, { ...rule, source });
    }
    return [...routes.values()];
  },
};

// Bundle just the public paths. A production server need not have src/app on disk.
module.exports = phase => ({
  ...nextConfig,
  ...(phase === PHASE_PRODUCTION_BUILD && {
    env: { COMPUTYNE_PAGE_PATHS: JSON.stringify(publicPagePaths()) },
  }),
});
