import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A static site: GitHub Pages serves the files of `out/`.
  output: "export",
  // One `index.html` per folder, which is how GitHub Pages resolves addresses.
  trailingSlash: true,
};

export default nextConfig;
