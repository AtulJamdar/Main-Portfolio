import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/case-studies", destination: "/projects", permanent: true },
      { source: "/experience", destination: "/about#experience", permanent: true },
      { source: "/services", destination: "/about#services", permanent: true },
    ];
  },
};

export default nextConfig;
