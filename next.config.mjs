/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/services', destination: '/#services', permanent: true },
      { source: '/resume', destination: '/#resume', permanent: true },
      { source: '/work', destination: '/#work', permanent: true },
    ];
  },
};

export default nextConfig;
