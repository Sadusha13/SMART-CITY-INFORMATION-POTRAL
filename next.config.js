/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/smart-city-information-portal",
  assetPrefix: "/smart-city-information-portal/",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
