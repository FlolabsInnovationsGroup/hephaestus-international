import type { NextConfig } from "next";
import { basePath, isGithubPages } from "./lib/site-url";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        basePath,
        assetPrefix: basePath ? `${basePath}/` : undefined,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [
            // The default *.vercel.app production host duplicates the custom domain.
            {
              source: "/:path*",
              has: [{ type: "host", value: "hephaestus-international.vercel.app" }],
              destination: "https://www.hephaestus.international/:path*",
              permanent: true,
            },
            {
              source: "/blogs",
              destination: "/gallery",
              permanent: true,
            },
          ];
        },
      }),
};

export default nextConfig;
