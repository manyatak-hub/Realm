/** @type {import('next').NextConfig} */
const nextConfig = {
  // The page is fully static, so `npm run build` writes plain files to ./out that any host can serve.
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
