/** @type {import('next').NextConfig} */
const nextConfig = {};

export default {
    nextConfig,
    output: 'export', 
    images: {
      unoptimized: true, // 画像最適化を無効化
    },
    eslint: {
    ignoreDuringBuilds: true,
  },
}
