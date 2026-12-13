// One template for the 5 truck model pages (/used-eicher-10-75 ...) and the 4 town pages (/used-eicher-trucks-kheda ...).
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import UsedNotice from "@/components/UsedNotice";
import { CITIES, MODELS, modelFaq, type CityPage, type ModelPage } from "@/lib/data";
import { PHONES, SITE, wa } from "@/lib/site";
import { seo, breadcrumbs, faqSchema } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...MODELS, ...CITIES].map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const findModel = (slug: string) => MODELS.find((m) => m.slug === slug);
const findCity = (slug: string) => CITIES.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = findModel(slug);
  if (m) return seo(`Used ${m.name} for Sale in Kheda, Gujarat | Zam Zam Auto Consult`,
    `Buy a second-hand ${m.name} truck in Kheda, Gujarat. Checked condition, clean papers, RC transfer and used truck finance for buyers in Kheda, Nadiad, Anand and Ahmedabad. Call 78019 33232.`, `/${slug}`);
  const c = findCity(slug);
  if (c) return { ...seo(c.title, c.desc, `/${slug}`), other: { "geo.placename": `${c.name}, Gujarat` } };
  return {};
}

const Ctas = ({ text }: { text: string }) => (
  <div className="city-ctas">
    <a href={wa(text)} className="btn btn-wa"><Icon name="chat" />WhatsApp for Photos &amp; Price</a>
    <a href={PHONES.imran.tel} className="btn btn-red"><Icon name="phone" />Call {PHONES.imran.name}</a>
  </div>
);

const FaqList = ({ faq }: { faq: [string, string][] }) => (
  <div className="faq-list">
    {faq.map(([q, a], i) => <details key={q} className="faq-item" open={i === 0}><summary>{q}</summary><div className="faq-body"><p>{a}</p></div></details>)}
  </div>
);

const VisitCard = ({ title = "Visit Our Yard" }: { title?: string }) => (
  <div className="city-visit">
    <h3>{title}</h3>
    <p><Icon name="pin" />Ratanpur, Kheda, Gujarat</p>
    <p><Icon name="clock" />{SITE.hours}</p>
    <p><Icon name="phone" /><a href={PHONES.imran.tel}>{PHONES.imran.name}: {PHONES.imran.short}</a></p>
    <p><Icon name="phone" /><a href={PHONES.majid.tel}>{PHONES.majid.name}: {PHONES.majid.short}</a></p>
    <a href={SITE.mapUrl} target="_blank" rel="noopener" className="btn btn-blue full"><Icon name="pin" />Get Directions</a>
  </div>
);

function Model({ m }: { m: ModelPage }) {
  const faq = modelFaq(m.name);
  const trail: [string, string][] = [["Home", "/"], ["Trucks for Sale", "/trucks"], [`Used ${m.name}`, `/${m.slug}`]];
  const vehicle = {
    "@context": "https://schema.org", "@type": "Vehicle", name: `Used ${m.name}`, brand: { "@type": "Brand", name: m.brand },
    itemCondition: "https://schema.org/UsedCondition", image: SITE.url + m.img, url: `${SITE.url}/${m.slug}`, description: m.lead,
    vehicleConfiguration: "Commercial truck", fuelType: "Diesel",
    offers: { "@type": "Offer", availability: "https://schema.org/InStock", itemCondition: "https://schema.org/UsedCondition", seller: { "@id": `${SITE.url}/#dealer` } },
  };
  return (
    <>
      <JsonLd data={[breadcrumbs(trail), vehicle, faqSchema(faq)]} />
      <PageHero trail={trail} title={`Used ${m.name} for Sale`}>
        <p>Checked, second-hand <b>{m.name}</b> trucks at our yard in <b>Ratanpur, Kheda</b>. Not new and not first-owner: honest condition, clean papers and a fair price.</p>
      </PageHero>
      <section className="section model-detail">
        <div className="container model-grid">
          <div className="model-photo"><Image src={m.img} alt={`Used ${m.name} truck for sale in Kheda, Gujarat`} width={900} height={600} sizes="(max-width: 1000px) 100vw, 55vw" priority /></div>
          <div className="model-info">
            <span className="tag">Pre-owned · {m.brand}</span>
            <h2>Second-Hand {m.name} for Sale</h2>
            <p>{m.lead}</p>
            <div className="spec-row"><div><b>{m.gvw}</b><span>GVW class</span></div><div><b>Diesel</b><span>Fuel</span></div><div><b>{m.best}</b><span>Best for</span></div></div>
            <Ctas text={`Hi, I am interested in a used ${m.name}. Please share year, km, photos and price.`} />
          </div>
        </div>
      </section>
      <section className="section city-why">
        <div className="container city-why-grid">
          <div>
            <h2 className="city-h2">Who Should Buy a Used {m.name}?</h2>
            <ul className="city-why-list">{m.suits.map((x) => <li key={x}><Icon name="check" /><div><p>{x}</p></div></li>)}</ul>
          </div>
          <div className="city-visit">
            <h3>What We Check on Every {m.name}</h3>
            {m.check.map((x) => <p key={x}><Icon name="check" />{x}</p>)}
            <p><Icon name="check" />RC, insurance, fitness, permit and loan NOC</p>
          </div>
        </div>
      </section>
      <section className="section faq">
        <div className="container faq-wrap">
          <h2 className="faq-title">Used {m.name}: Questions</h2>
          <FaqList faq={faq} />
          <UsedNotice />
          <p className="city-others">Other trucks: {MODELS.filter((o) => o.slug !== m.slug).map((o) => <span key={o.slug}><Link href={`/${o.slug}`}>Used {o.name}</Link> · </span>)}<Link href="/trucks">All trucks for sale</Link></p>
        </div>
      </section>
    </>
  );
}

function City({ c }: { c: CityPage }) {
  const trail: [string, string][] = [["Home", "/"], ["Trucks for Sale", "/trucks"], [c.name, `/${c.slug}`]];
  return (
    <>
      <JsonLd data={[breadcrumbs(trail), faqSchema(c.faq)]} />
      <PageHero trail={trail} title={c.h1} className="city-hero">
        <p dangerouslySetInnerHTML={{ __html: c.intro }} />
        <Ctas text={`Hi, I am from ${c.name} and looking for a used Eicher / Tata truck. Please share what is available.`} />
      </PageHero>
      <section className="section city-models">
        <div className="container">
          <h2 className="city-h2">Second-Hand Trucks We Sell to {c.name} Buyers</h2>
          <div className="city-model-grid">
            {MODELS.map((m) => (
              <Link key={m.slug} className="city-model" href={`/${m.slug}`}>
                <Image src={m.img} alt={`Used ${m.name} for ${c.name} buyers`} width={560} height={373} sizes="(max-width: 640px) 50vw, 20vw" />
                <span><b>Used {m.name}</b><small>{m.short}</small></span>
              </Link>
            ))}
          </div>
          <UsedNotice />
        </div>
      </section>
      <section className="section city-why">
        <div className="container city-why-grid">
          <div>
            <h2 className="city-h2">Why {c.name} Buyers Choose Zam Zam Auto Consult</h2>
            <ul className="city-why-list">{c.why.map(([h, p]) => <li key={h}><Icon name="check" /><div><h3>{h}</h3><p>{p}</p></div></li>)}</ul>
          </div>
          <VisitCard />
        </div>
      </section>
      <section className="section faq city-faq">
        <div className="container faq-wrap">
          <h2 className="faq-title">Questions from {c.name} Buyers</h2>
          <FaqList faq={c.faq} />
          <p className="city-others">Also see: {CITIES.filter((o) => o.slug !== c.slug).map((o, i) => <span key={o.slug}>{i > 0 && " · "}<Link href={`/${o.slug}`}>Used trucks for {o.name}</Link></span>)}</p>
        </div>
      </section>
    </>
  );
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const m = findModel(slug);
  if (m) return <Model m={m} />;
  const c = findCity(slug);
  if (c) return <City c={c} />;
  notFound();
}
