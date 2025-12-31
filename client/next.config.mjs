/** @type {import('next').NextConfig} */
const nextConfig = { 
  reactStrictMode: true,
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow external images (unsplash, etc)
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1', 
        port: '8000', // Allow Laravel Local IP
      }
    ],
    unoptimized: true,
  },
}

export default nextConfig
