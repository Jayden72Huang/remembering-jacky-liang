import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    localPatterns: [{ pathname: "/media/**", search: "" }],
  },
  poweredByHeader: false,
};

export default config;
