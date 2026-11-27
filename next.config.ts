import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  reactStrictMode: true,
  devIndicators: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'barbershoptemplatepd.lovable.app',
      },
      {
        protocol: 'https',
        hostname: 'tmvdesigns.com',
      },
      {
        protocol: 'https',
        hostname: 'pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev',
      },
    ],
  },
};

export default nextConfig;
