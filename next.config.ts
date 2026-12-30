import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // The Docker image runs .next/standalone, which has only the files it needs.
  output: "standalone",
}

export default nextConfig
