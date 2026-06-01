/** @type {import('next').NextConfig} */
const isMobileExport = process.env.BUILD_MOBILE === '1';

const nextConfig = {
  reactStrictMode: true,
  ...(isMobileExport
    ? {
        output: 'export',
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          remotePatterns: [{ protocol: 'https', hostname: '**' }],
        },
      }),
};

export default nextConfig;
