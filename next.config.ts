import type { NextConfig } from 'next';
// Exporta HTML estático em docs/ para o GitHub Pages (Settings > Pages > main /docs).
const nextConfig: NextConfig = { output: 'export', distDir: 'build', trailingSlash: true, basePath: '/valente-advocacia', images: { unoptimized: true } };
export default nextConfig;
