import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { MODELS } from "@/lib/data";
import { wa } from "@/lib/site";

export const metadata = { title: { absolute: "Page Not Found | Zam Zam Auto Consult" }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageHero trail={[["Home", "/"], ["Page not found", "/404"]]} title="Sorry, this page is not here" className="nf">
      <p>The page may have moved. Find your used Eicher or Tata truck below, or call us.</p>
      <div className="city-ctas">
        <Link href="/trucks" className="btn btn-red"><Icon name="truck" />See Trucks for Sale</Link>
        <Link href="/" className="btn btn-line">Go to Home Page</Link>
        <a href={wa()} className="btn btn-wa"><Icon name="chat" />WhatsApp Us</a>
      </div>
      <p className="city-others" style={{ textAlign: "left" }}>Popular: {MODELS.map((m) => <span key={m.slug}><Link href={`/${m.slug}`}>Used {m.name}</Link> · </span>)}<Link href="/contact">Contact</Link></p>
    </PageHero>
  );
}
