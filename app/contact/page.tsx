import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import Icon from "@/components/Icon";
import ContactSection from "@/components/ContactSection";
import VisitUs from "@/components/VisitUs";
import { PHONES, SITE, wa } from "@/lib/site";
import { seo, breadcrumbs } from "@/lib/seo";

const TRAIL: [string, string][] = [["Home", "/"], ["Contact", "/contact"]];

export const metadata = seo(
  "Contact Zam Zam Auto Consult | Used Truck Dealer, Ratanpur, Kheda",
  "Contact Zam Zam Auto Consult in Ratanpur, Kheda, Gujarat for used Eicher and Tata trucks. Call or WhatsApp Imran Vahora on 78019 33232 or Abdul Majid Vahora on 80005 47010. Open Mon–Sat, 9 AM–7 PM.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(TRAIL), { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE.url}/contact`, name: "Contact Zam Zam Auto Consult", about: { "@id": `${SITE.url}/#dealer` } }]} />
      <PageHero trail={TRAIL} title="Contact Us">
        <p>Call, WhatsApp or visit our yard in <b>Ratanpur, Kheda</b> for second-hand Eicher and Tata trucks. We reply quickly with photos, year, kilometres and price.</p>
      </PageHero>
      <section className="section contact-cards">
        <div className="container">
          <div className="cc-grid">
            <a className="cc" href={PHONES.imran.tel}><span className="cc-ico fc-call"><Icon name="phone" /></span><b>{PHONES.imran.name}</b><span>{PHONES.imran.display}</span><small>Call &amp; WhatsApp</small></a>
            <a className="cc" href={PHONES.majid.tel}><span className="cc-ico fc-call"><Icon name="phone" /></span><b>{PHONES.majid.name}</b><span>{PHONES.majid.display}</span><small>Call</small></a>
            <a className="cc" href={wa()}><span className="cc-ico fc-wa"><Icon name="chat" /></span><b>WhatsApp</b><span>{PHONES.imran.display}</span><small>Photos, prices &amp; stock</small></a>
            <a className="cc" href={SITE.mapUrl} target="_blank" rel="noopener"><span className="cc-ico fc-pin"><Icon name="pin" /></span><b>Our Yard</b><span>{SITE.address.text}</span><small>{SITE.hours}</small></a>
          </div>
        </div>
      </section>
      <ContactSection anim={false} />
      <VisitUs />
    </>
  );
}
