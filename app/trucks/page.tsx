import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import UsedNotice from "@/components/UsedNotice";
import TruckCatalog from "@/components/TruckCatalog";
import { CITIES, MODELS } from "@/lib/data";
import { PHONES, SITE } from "@/lib/site";
import { seo, breadcrumbs } from "@/lib/seo";

const TRAIL: [string, string][] = [["Home", "/"], ["Trucks for Sale", "/trucks"]];

export const metadata = seo(
  "Zam Zam Auto Consult | Pre-Owned Eicher & Tata Trucks for Sale",
  "See pre-owned Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks for sale at Zam Zam Auto Consult, Kheda. Checked condition, RC transfer and finance for Nadiad, Anand & Ahmedabad.",
  "/trucks",
);

const ITEM_LIST = {
  "@context": "https://schema.org", "@type": "ItemList", name: "Used Eicher and Tata trucks for sale in Kheda",
  itemListElement: MODELS.map((m, i) => ({
    "@type": "ListItem", position: i + 1,
    item: {
      "@type": "Vehicle", name: `Used ${m.name}`, url: `${SITE.url}/${m.slug}`, brand: { "@type": "Brand", name: m.brand },
      itemCondition: "https://schema.org/UsedCondition",
      offers: { "@type": "Offer", availability: "https://schema.org/InStock", seller: { "@id": `${SITE.url}/#dealer` } },
    },
  })),
};

export default function TrucksPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(TRAIL), ITEM_LIST]} />
      <PageHero trail={TRAIL} title="Used Eicher & Tata Trucks for Sale in Kheda">
        <p>Our main trucks: <b>Eicher 10.59, 10.75, 11.10</b> and <b>Tata 407, LPT 709</b>. Every one checked, with clean papers and a fair price. Stock changes every week: tap <b>Check Availability</b> on any model to get today&apos;s trucks with year, kilometres, photos and price.</p>
        <div className="page-hero-chips sell-chips">
          <span><Icon name="wrench" />Checked condition</span>
          <span><Icon name="doc" />RC transfer done</span>
          <span><Icon name="bank" />Used truck finance</span>
          <span><Icon name="truck" />Test drive in Ratanpur, Kheda</span>
        </div>
      </PageHero>

      <TruckCatalog />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <p className="note">GVW values are indicative for each model. Year, kilometres and condition vary by truck. Call or WhatsApp {PHONES.imran.name} on {PHONES.imran.short}, or call {PHONES.majid.name} on {PHONES.majid.short}, for the trucks in stock today. Visit our yard in Ratanpur, Kheda, Gujarat.</p>
          <UsedNotice />
          <p className="note">Buying from nearby? See {CITIES.map((c, i) => <span key={c.slug}>{i > 0 && " · "}<Link href={`/${c.slug}`}>{c.name}</Link></span>)}</p>
        </div>
      </section>

      <section className="banner">
        <div className="banner-img">
          <Image src="/assets/photos/eicher-orange.webp" alt="Used Eicher truck for sale in Kheda" width={930} height={620} sizes="(max-width: 900px) 100vw, 60vw" />
        </div>
        <div className="banner-card">
          <span className="eyebrow">Can&apos;t Find Your Model?</span>
          <h2>We&apos;ll Find the Right Used Truck for You</h2>
          <p>Tell us the model, year and budget you want. If it is not in stock today, we will look for a good one and call you as soon as we find it.</p>
          <Link href="/contact" className="btn btn-white">Tell Us Your Need</Link>
        </div>
      </section>
    </>
  );
}
