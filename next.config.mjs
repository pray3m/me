/** @type {import('next').NextConfig} */
const nextConfig = {
  // class-variance-authority still imports clsx; point it at cn so the bundle
  // carries one class-merging implementation. cva uses a named import, which
  // cn provides.
  turbopack: {
    resolveAlias: {
      clsx: "cn",
    },
  },
  outputFileTracingIncludes: {
    "/opengraph-image": ["./common/styles/fonts/og/*.ttf"],
    "/projects/[slug]/opengraph-image": ["./common/styles/fonts/og/*.ttf"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "repository-images.githubusercontent.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "premgautam.com",
        pathname: "**",
      },
    ],
  },
}

let config = nextConfig
if (process.env.ANALYZE === "true") {
  const { default: bundleAnalyzer } = await import("@next/bundle-analyzer")
  config = bundleAnalyzer({ enabled: true })(nextConfig)
}

export default config
