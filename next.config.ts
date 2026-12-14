import type { NextConfig } from "next";

const apiHostnames = ["api.amdari.io", "dev.amdari.io"] as const;
const apiPathnames = [
  "/images/**",
  "/storage/**",
  "/api/storage/**",
  "/api/images/**",
  "/tools/**",
] as const;

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@n8n/chat"],
  images: {
    remotePatterns: [
      ...apiHostnames.flatMap((hostname) =>
        apiPathnames.map((pathname) => ({
          protocol: "https" as const,
          hostname,
          pathname,
        })),
      ),
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
