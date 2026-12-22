import type { NextConfig } from "next";
import { BASE_PATH } from "./src/data/portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  // GitHub Pages serves /handbook/ from handbook/index.html.
  trailingSlash: true,
};

export default nextConfig;
