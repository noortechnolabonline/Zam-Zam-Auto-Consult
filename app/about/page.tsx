import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import UsedNotice from "@/components/UsedNotice";
import { seo, breadcrumbs } from "@/lib/seo";

const TRAIL: [string, string][] = [["Home", "/"], ["About", "/about"]];

export const metadata = seo("About Zam Zam Auto Consult | Used Eicher & Tata Dealer, Kheda", "Zam Zam Auto Consult is a used Eicher and Tata truck dealer in Ratanpur, Kheda, run by Imran Majidbhai Vahora. Checked second-hand trucks, honest condition reports, fair prices and full paperwork support.", "/about");

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(TRAIL), { "@context": "https://schema.org", "@type": "AboutPage", url: "https://www.zamzam-autoconsult.online/about", name: "About Zam Zam Auto Consult", about: { "@id": "https://www.zamzam-autoconsult.online/#dealer" } }]} />
      <PageHero trail={TRAIL} title="About Zam Zam Auto Consult">
        <p>An independent used truck dealer in <b>Ratanpur, Kheda</b>, helping buyers across Gujarat get good second-hand Eicher and Tata trucks at a fair price.</p>
      </PageHero>
      <section className="section">
          <div className="container about-grid">
            <div className="legal about-text">
              <h2>Who we are</h2>
              <p>Zam Zam Auto Consult (also written ZamZam Autoconsult) is a used commercial truck dealer in <b>Ratanpur, Kheda, Gujarat</b>, run by <b>Imran Majidbhai Vahora</b> with <b>Abdul Majid Vahora</b>. We help transporters, traders, contractors and first-time truck owners buy good second-hand trucks at a fair price.</p>
              <h2>What we sell</h2>
              <p>We mainly deal in pre-owned <Link href="/used-eicher-10-75">Eicher 10.75</Link>, <Link href="/used-eicher-10-59">Eicher 10.59</Link>, <Link href="/used-eicher-11-10">Eicher 11.10</Link>, <Link href="/used-tata-407">Tata 407</Link> and <Link href="/used-tata-lpt-709">Tata LPT 709</Link> trucks. Newer Eicher Pro models can be found on request.</p>
              <h2>How we work</h2>
              <ul>
                <li><b>We check every truck</b> before offering it: engine, gearbox, chassis, brakes, tyres, body and papers.</li>
                <li><b>We tell you the faults too.</b> Year, kilometres, number of previous owners and condition are shared before you pay.</li>
                <li><b>One fair, final price</b> with no hidden charges.</li>
                <li><b>We handle the papers</b>: RC transfer, insurance and loan NOC, and we help arrange used truck finance.</li>
              </ul>
              <h2>Who we serve</h2>
              <p>Buyers come to our yard from <Link href="/used-eicher-trucks-kheda">Kheda</Link>, <Link href="/used-eicher-trucks-nadiad">Nadiad</Link>, <Link href="/used-eicher-trucks-anand">Anand</Link>, <Link href="/used-eicher-trucks-ahmedabad">Ahmedabad</Link>, Vadodara and towns across Gujarat.</p>
              <UsedNotice />
            </div>
            <aside className="city-visit">
              <h3>Talk to Us</h3>
              <p><Icon name="pin" />Ratanpur, Kheda, Gujarat 387570</p>
              <p><Icon name="clock" />Mon – Sat, 9 AM – 7 PM</p>
              <p><Icon name="phone" /><a href="tel:+917801933232">Imran Vahora: 78019 33232</a></p>
              <p><Icon name="phone" /><a href="tel:+918000547010">Abdul Majid Vahora: 80005 47010</a></p>
              <Link href="/contact" className="btn btn-blue full">Contact Us</Link>
            </aside>
          </div>
        </section>
    
    </>
  );
}
