import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zam Zam Auto Consult", short_name: "Zam Zam", description: "Used Eicher and Tata trucks in Kheda, Gujarat",
    start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0033a0",
    icons: [
      { src: "/assets/logo/zamzam-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/logo/zamzam-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
