import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  // Replace with your repository name
  basePath: isProd ? '/Chua-Thanh-Than-Dang-Chua-Lanh-Noi-Dau-Mo-Coi' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
