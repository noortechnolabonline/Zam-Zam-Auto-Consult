import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IconSprite from "@/components/IconSprite";
import Enhancements from "@/components/Enhancements";
import { SITE } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], variable: "--font-montserrat", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], variable: "--font-poppins", display: "swap" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-roboto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Buy Pre-Owned Eicher & Tata Trucks in Kheda`, template: `%s | ${SITE.name}` },
  applicationName: SITE.name,
  icons: {
    icon: [{ url: "/assets/logo/zamzam-icon-32.png", sizes: "32x32" }, { url: "/assets/logo/zamzam-icon-192.png", sizes: "192x192" }],
    apple: "/assets/logo/zamzam-icon-192.png",
  },
  other: { "geo.region": "IN-GJ", "geo.placename": "Ratanpur, Kheda, Gujarat" },
  // Paste the Google Search Console verification code here when Google gives it:
  // verification: { google: "YOUR-CODE" },
};

export const viewport: Viewport = { themeColor: "#0033a0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${montserrat.variable} ${poppins.variable} ${roboto.variable}`}>
      <body>
        <IconSprite />
        <Header />
        <main>{children}</main>
        <Footer />
        <Enhancements />
      </body>
    </html>
  );
}
