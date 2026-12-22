import type { NextConfig } from "next";

// PREVIEW_EXPORT=1 produces a static preview (no server routes). The assistant
// then answers from the bundled knowledge base instead of the Claude API.
const preview = process.env.PREVIEW_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(preview
    ? { output: "export", distDir: ".next-preview", trailingSlash: true, images: { unoptimized: true }, pageExtensions: ["tsx"] }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
  env: { NEXT_PUBLIC_PREVIEW: preview ? "1" : "0" },
};

export default config;
