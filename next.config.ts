import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath,
  ...(basePath ? { output: "export" as const, images: { unoptimized: true } } : {}),
  poweredByHeader: false,
  devIndicators: false,
  outputFileTracingExcludes: { "/*": ["./.portfolio-data/**/*"] },
};

export default nextConfig;
