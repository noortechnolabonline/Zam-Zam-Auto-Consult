import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import UsedNotice from "@/components/UsedNotice";
import { seo, breadcrumbs } from "@/lib/seo";
import { GUIDE_FAQ } from "@/lib/data";
import { faqSchema } from "@/lib/seo";

const TRAIL: [string, string][] = [["Home", "/"], ["Buy a Pre-Owned Eicher", "/buy-used-eicher-truck"]];

export const metadata = seo("Buy a Pre-Owned Eicher Truck in Gujarat | Buying Guide | Zam Zam", "How to buy a good pre-owned Eicher or Tata truck in Kheda, Nadiad, Anand or Ahmedabad: which model to choose, what to check, documents for RC transfer and used truck finance. By Zam Zam Auto Consult, Ratanpur, Kheda.", "/buy-used-eicher-truck");

export default function BuyUsedEicherTruckPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(TRAIL), faqSchema(GUIDE_FAQ)]} />
      <PageHero trail={TRAIL} title="Buy a Pre-Owned Eicher Truck">
        <p>A simple guide to choosing, checking and buying a good <b>second-hand Eicher or Tata truck</b> in Gujarat, from the team at Zam Zam Auto Consult, Ratanpur, Kheda.</p>
              <div className="city-ctas">
                <a href="https://wa.me/917801933232?text=Hi%2C%20I%20want%20to%20buy%20a%20pre-owned%20Eicher%20truck.%20Please%20share%20what%20is%20available." className="btn btn-wa"><Icon name="chat" />WhatsApp for Photos &amp; Price</a>
                <a href="tel:+917801933232" className="btn btn-red"><Icon name="phone" />Call Imran Vahora</a>
              </div>
      </PageHero>
      <section className="section">
          <div className="container legal guide">
            <h2>Why buy a pre-owned Eicher?</h2>
            <ul>
              <li><b>Save lakhs</b> compared to a new truck, with a lower EMI.</li>
              <li><b>Start earning sooner:</b> no waiting time, and the truck is ready to work.</li>
              <li><b>Easy parts and service:</b> Eicher and Tata trucks are serviced in every town in Gujarat.</li>
            </ul>

            <h2>Which used truck is right for you?</h2>
            <div className="table-wrap"><table className="guide-table">
              <thead><tr><th>Truck</th><th>GVW class</th><th>Best for</th></tr></thead>
              <tbody>
                <tr><td><Link href="/used-tata-407">Tata 407</Link></td><td>~4.5 T</td><td>Local delivery, shifting, market runs</td></tr>
                <tr><td><Link href="/used-eicher-10-59">Eicher 10.59</Link></td><td>~6 T</td><td>Local goods, first truck</td></tr>
                <tr><td><Link href="/used-eicher-10-75">Eicher 10.75</Link></td><td>~7.5 T</td><td>City and nearby-town trips</td></tr>
                <tr><td><Link href="/used-tata-lpt-709">Tata LPT 709</Link></td><td>~7.5 T</td><td>Regular regional goods</td></tr>
                <tr><td><Link href="/used-eicher-11-10">Eicher 11.10</Link></td><td>~11 T</td><td>Heavier intercity loads</td></tr>
              </tbody>
            </table></div>
            <p className="updated">GVW values are indicative. Confirm on each truck's RC.</p>

            <h2>What to check before buying a used truck</h2>
            <ul>
              <li><b>Engine:</b> cold start, smoke colour, oil leaks and unusual noise.</li>
              <li><b>Clutch and gearbox:</b> smooth shifting, no slipping or grinding.</li>
              <li><b>Chassis:</b> no cracks or heavy welding; check springs and axles.</li>
              <li><b>Brakes, steering and tyres:</b> brake response, steering play and tyre life left.</li>
              <li><b>Body and cabin:</b> rust, load body condition and electricals.</li>
              <li><b>Papers:</b> RC owner name, number of previous owners, insurance, fitness, permit, tax and loan NOC.</li>
            </ul>
            <p>We check all of this before we offer a truck, and you are welcome to bring your own mechanic.</p>

            <h2>How buying from Zam Zam Auto Consult works</h2>
            <ol>
              <li><b>Tell us your need</b> on call or WhatsApp: load, route and budget.</li>
              <li><b>Get photos and prices</b> of matching trucks in stock.</li>
              <li><b>Visit our yard</b> in Ratanpur, Kheda: inspect and test drive.</li>
              <li><b>Agree one fair price</b> and arrange finance if needed.</li>
              <li><b>Papers done</b>: RC transfer, insurance and NOC. Drive home and start earning.</li>
            </ol>
            <UsedNotice />

            <h2>Questions about buying a used truck</h2>
            <div className="faq-list">
                <details className="faq-item" open><summary>Is it better to buy a used Eicher or a new one?</summary><div className="faq-body"><p>A good second-hand Eicher earns almost the same as a new one, for a lot less money. Your EMI is lower and you start earning sooner. The key is buying a checked truck with clean papers.</p></div></details>
                <details className="faq-item"><summary>Which documents are needed to transfer a used truck?</summary><div className="faq-body"><p>The RC, valid insurance, fitness and permit (where needed), PUC, the loan NOC and Form 35 if the truck had a loan, and ownership transfer forms (Form 29 and Form 30) signed by the seller. We prepare and check these for you.</p></div></details>
                <details className="faq-item"><summary>How many previous owners is too many?</summary><div className="faq-body"><p>It depends on the truck. A well-maintained truck with two owners can be better than a neglected one with one. We always show you the RC and tell you the real history.</p></div></details>
                <details className="faq-item"><summary>Can I get a loan for a pre-owned Eicher truck?</summary><div className="faq-body"><p>Yes. Banks and finance companies give loans on used commercial vehicles. We help you with the application and paperwork.</p></div></details>
            </div>
          </div>
        </section>
    
    </>
  );
}
