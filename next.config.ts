import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingExcludes: { "/*": ["./.portfolio-data/**/*"] },
};

export default nextConfig;
