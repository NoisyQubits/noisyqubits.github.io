import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // allow dev assets to load through cloudflared quick tunnels (mobile preview)
  allowedDevOrigins: ["*.trycloudflare.com"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
