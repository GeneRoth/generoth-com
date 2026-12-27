import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      { source: "/tools", destination: "/projects", permanent: true },
      { source: "/business-operations", destination: "/operations-support", permanent: true },
    ];
  },
};

export default nextConfig;
