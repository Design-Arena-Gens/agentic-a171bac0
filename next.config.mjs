/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      allowedOrigins: ["agentic-a171bac0.vercel.app", "localhost:3000"]
    }
  }
};

export default nextConfig;
