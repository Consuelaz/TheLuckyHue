import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Static export: every route is prerendered to HTML so the site can be hosted
   * on any static host or CDN (CloudStudio, Vercel, OSS, Pages). The calculator
   * reads its share parameters in the browser from the query string.
   *
   * `trailingSlash` makes each route an `index.html` inside a folder, which is
   * the layout every plain static file server understands.
   */
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
