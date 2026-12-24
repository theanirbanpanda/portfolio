import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is prerendered — export static HTML/CSS/JS so any static
  // host (Netlify, Cloudflare Pages, GitHub Pages, S3, Nginx) can serve it.
  output: "export",
  images: {
    unoptimized: true,
  },
  devIndicators: false,
};

export default nextConfig;
