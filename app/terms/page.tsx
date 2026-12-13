import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { seo, breadcrumbs } from "@/lib/seo";

const TRAIL: [string, string][] = [["Home", "/"], ["Terms of Use", "/terms"]];

export const metadata = seo("Terms of Use | Zam Zam Auto Consult", "Terms for using the Zam Zam Auto Consult website and enquiring about pre-owned Eicher and Tata trucks.", "/terms");

export default function TermsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(TRAIL)]} />
      <PageHero trail={TRAIL} title="Terms of Use">
        <p>The terms for using this website and enquiring about our pre-owned trucks.</p>
      </PageHero>
        <section className="section">
          <div className="container legal">
            <p className="updated">Last updated: 13 December 2026</p>
            <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>

            <h2>1. About us</h2>
            <p>Zam Zam Auto Consult is an independent dealer of pre-owned (second-hand) commercial trucks, based in Ratanpur, Kheda, Gujarat. We are not an authorised dealer of, or connected with, Eicher Motors, VE Commercial Vehicles or Tata Motors.</p>

            <h2>2. Truck information on this website</h2>
            <ul>
              <li>Model descriptions, specifications (such as GVW) and photos are for general guidance only. Photos may show a typical model and not the exact truck for sale.</li>
              <li>Each pre-owned truck's year, kilometres, condition and price are confirmed only when you contact us or see the truck.</li>
              <li>Stock changes often. A model shown here may not be available at the time you ask.</li>
              <li>Nothing on this website is an offer to sell at a fixed price. A sale is final only when we both agree in writing and payment is made.</li>
            </ul>

            <h2>3. Second-hand vehicles only</h2>
            <ul>
              <li>Every vehicle we sell is a <b>second-hand (pre-owned)</b> vehicle. We do not sell new vehicles.</li>
              <li>Our vehicles are <b>not first-owner</b>. Each has been registered, owned and used before, and may have had one or more previous owners.</li>
              <li>For each truck we share the year of manufacture, kilometres (odometer reading), number of previous owners as shown on the RC, and known condition before sale. Odometer readings and service history are given as available from previous owners.</li>
              <li>Normal wear and tear for a used vehicle of its age and kilometres is expected and is not a defect.</li>
              <li>Any warranty is given only if written on the sale documents. Manufacturer warranties from Eicher or Tata may have ended or may not transfer.</li>
            </ul>

            <h2>4. Inspection and condition</h2>
            <p>We check our trucks before sale and tell you honestly about their condition. Because they are used vehicles, we encourage you to inspect the truck yourself, bring your own mechanic and take a test drive before buying. Unless a written warranty is given at the time of sale, trucks are sold in the condition seen and agreed at purchase.</p>

            <h2>5. Finance, papers and transfer</h2>
            <p>Finance is provided by independent banks and finance companies, subject to their own approval, rates and terms. We help with RC transfer, insurance and other paperwork, but timings depend on the RTO and other authorities.</p>

            <h2>6. Use of this website</h2>
            <ul>
              <li>Please use this website only for lawful purposes and do not try to damage or misuse it.</li>
              <li>The text, design and logo of this website belong to Zam Zam Auto Consult and may not be copied without permission.</li>
              <li>Eicher and Tata are trademarks of their respective owners and are used here only to describe the trucks we sell.</li>
            </ul>

            <h2>7. Links to other services</h2>
            <p>This website links to WhatsApp, Google Maps and other services. We are not responsible for their content or how they handle your data.</p>

            <h2>8. Limitation of liability</h2>
            <p>We try to keep this website accurate and up to date, but we do not guarantee that it is free of errors. To the extent allowed by law, we are not liable for any loss arising from relying on information on this website without confirming it with us.</p>

            <h2>9. Governing law</h2>
            <p>These terms are governed by the laws of India. Any dispute is subject to the courts of Kheda district, Gujarat.</p>

            <h2>10. Contact us</h2>
            <p>Zam Zam Auto Consult, Ratanpur, Kheda, Gujarat, India<br />
            Imran Vahora: <a href="tel:+917801933232">+91 78019 33232</a> (call &amp; WhatsApp)<br />
            Abdul Majid Vahora: <a href="tel:+918000547010">+91 80005 47010</a> (call)</p>
          </div>
        </section>

  
    </>
  );
}
