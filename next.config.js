/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'streetpaws-4.onrender.com',
      },
    ],
  },
};

module.exports = nextConfig;
