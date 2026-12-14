import type { Metadata } from "next";
import { SITE, abs } from "./site";

/** Full SEO tags for a page: title, description, canonical address, WhatsApp/Facebook/Twitter previews. */
export function seo(title: string, description: string, path: string, opts: { noindex?: boolean; languages?: Record<string, string>; locale?: string } = {}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path), ...(opts.languages ? { languages: Object.fromEntries(Object.entries(opts.languages).map(([k, v]) => [k, abs(v)])) } : {}) },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website", locale: opts.locale || "en_IN", siteName: SITE.name, url: abs(path), title, description,
      images: [{ url: abs(SITE.ogImage), width: 1200, height: 630, alt: "Used Eicher and Tata trucks for sale at Zam Zam Auto Consult, Kheda" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [abs(SITE.ogImage)] },
  };
}

export const breadcrumbs = (trail: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

const strip = (s: string) => s.replace(/<[^>]+>/g, "");
export const faqSchema = (faq: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })),
});
