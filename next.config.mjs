/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: [
    "mongodb-memory-server",
    "mongoose",
    "uploadthing",
    "@uploadthing/mime-types",
  ],
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "utfs.io" },
      { protocol: "https", hostname: "*.ufs.sh" },
      { protocol: "https", hostname: "img.clerk.com" },
    ],
  },
};

export default nextConfig;
