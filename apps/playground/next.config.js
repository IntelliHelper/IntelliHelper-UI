/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@intelli/ui", "@intelli/themes", "@intelli/utils"],
  // Modern Baseline browsers only — see root browserslist (Chrome/Edge/FF 111+, Safari 16.4+).
  experimental: {
    // Tree-shake barrel imports from the design system (critical for mobile TBT)
    optimizePackageImports: ["@intelli/ui", "@intelli/themes", "@intelli/utils"],
    // Inline the stylesheet into <head> so first paint never waits on a
    // render-blocking CSS request (app-router-native; optimizeCss/critters
    // only runs for the pages router).
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        source: "/docs",
        destination: "/getting-started",
        permanent: true,
      },
      {
        source: "/docs/:path*",
        destination: "/getting-started",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Cloudflare Web Analytics beacon is injected at the edge.
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://api.github.com https://cloudflareinsights.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
