/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // next/image serves AVIF first, then WebP, at exactly these widths.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 768, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [60, 70, 75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  poweredByHeader: false,
};

export default nextConfig;
