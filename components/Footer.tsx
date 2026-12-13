import Link from "next/link";
import Image from "next/image";
import Icon from "./Icon";
import { MODELS, CITIES } from "@/lib/data";
import { PHONES, SITE, wa } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="f-brand">
          <Link href="/" className="logo logo-img logo-card" aria-label={`${SITE.name} home`}>
            <Image src="/assets/logo/zamzam-logo-400.webp" width={400} height={131} sizes="180px" alt="ZamZam Auto Consult" />
          </Link>
          <p className="f-desc">Zam Zam Auto Consult (ZamZam Autoconsult), Kheda: trusted dealer of checked, second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks. Clean papers, fair price and easy finance, from our yard in Ratanpur, Kheda.</p>
        </div>
        <nav className="f-links" aria-label="Trucks">
          <h4>Trucks</h4>
          {MODELS.map((m) => <Link key={m.slug} href={`/${m.slug}`}>Used {m.name}</Link>)}
        </nav>
        <nav className="f-links" aria-label="Useful links">
          <h4>Links</h4>
          <Link href="/trucks">Trucks for Sale</Link>
          <Link href="/buy-used-eicher-truck">Buying Guide</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </nav>
        <nav className="f-links" aria-label="Areas">
          <h4>Areas</h4>
          {CITIES.map((c) => <Link key={c.slug} href={`/${c.slug}`}>{c.name}</Link>)}
        </nav>
        <div className="f-contact">
          <h4>Contact</h4>
          <a href={PHONES.imran.tel}><span className="fc-ico fc-call"><Icon name="phone" /></span><span><b>{PHONES.imran.name}</b><small>Call</small></span></a>
          <a href={PHONES.majid.tel}><span className="fc-ico fc-call"><Icon name="phone" /></span><span><b>{PHONES.majid.name}</b><small>Call</small></span></a>
          <a href={wa()}><span className="fc-ico fc-wa"><Icon name="chat" /></span><span><b>WhatsApp</b><small>{PHONES.imran.name}</small></span></a>
          <a href={SITE.mapUrl} target="_blank" rel="noopener"><span className="fc-ico fc-pin"><Icon name="pin" /></span><span><b>Ratanpur, Kheda</b><small>Gujarat, India</small></span></a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container fb-inner">
          <span className="fb-copy"><span>© {year} {SITE.name}</span><span className="fb-legal"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link></span></span>
          <span className="fb-powered">Powered by <a href="https://www.noortechnolab.online/" target="_blank" rel="noopener noreferrer">Noor TechnoLab</a></span>
        </div>
        <p className="container fb-tm">All trucks sold are second-hand (pre-owned): not new and not first-owner. Zam Zam Auto Consult is an independent used-truck dealer, not an authorised Eicher or Tata dealer. Eicher and Tata are trademarks of their respective owners.</p>
      </div>
    </footer>
  );
}
