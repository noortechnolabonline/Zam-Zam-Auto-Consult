import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/index", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/products", destination: "/trucks", permanent: true },
      { source: "/buy", destination: "/trucks", permanent: true },
      // old static-site addresses: /index.html, /products.html, /trucks/index.html ...
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/products.html", destination: "/trucks", permanent: true },
      { source: "/:page([a-z0-9-]+)/index.html", destination: "/:page", permanent: true },
      { source: "/:page([a-z0-9-]+).html", destination: "/:page", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
