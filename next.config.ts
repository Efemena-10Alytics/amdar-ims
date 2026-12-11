import type { NextConfig } from "next";

function getApiImageRemoteConfig(): {
  protocol: "http" | "https";
  hostname: string;
} {
  const raw =
    process.env.NEXT_PUBLIC_REACT_IMAGE_URL_ALT?.trim() ||
    process.env.NEXT_PUBLIC_REACT_APP_API_URL?.trim() ||
    "https://api.amdari.io";
  try {
    const parsed = new URL(raw);
    return {
      protocol: parsed.protocol === "http:" ? "http" : "https",
      hostname: parsed.hostname,
    };
  } catch {
    return { protocol: "https", hostname: "api.amdari.io" };
  }
}

const apiImageRemote = getApiImageRemoteConfig();

const nextConfig: NextConfig = {
  reactCompiler: true,
  transpilePackages: ["@n8n/chat"],
  images: {
    remotePatterns: [
      {
        ...apiImageRemote,
        pathname: "/images/**",
      },
      {
        ...apiImageRemote,
        pathname: "/storage/**",
      },
      {
        ...apiImageRemote,
        pathname: "/api/storage/**",
      },
      {
        ...apiImageRemote,
        pathname: "/api/images/**",
      },
      {
        ...apiImageRemote,
        pathname: "/tools/**",
      },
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
