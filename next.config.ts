import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github-profile-trophy.vercel.app",
      },
      {
        protocol: "https",
        hostname: "github-profile-trophy-fork-two.vercel.app",
      },
      {
        protocol: "https",
        hostname: "github-readme-stats.vercel.app",
      },
      {
        protocol: "https",
        hostname: "github-readme-streak-stats.herokuapp.com",
      },
      {
        protocol: "https",
        hostname: "leetcard.jacoblin.cool",
      },
      {
        protocol: "https",
        hostname: "leetcode-badge-showcase.vercel.app",
      },
    ],
  },
};

export default nextConfig;
