import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      rules: {
        "*.glsl": {
          loaders: ["ts-shader-loader"],
          as: "*.js",
        },
      },
    },
  },
};

export default nextConfig;
