import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import { seo, breadcrumbs } from "@/lib/seo";

const TRAIL: [string, string][] = [["Home", "/"], ["Privacy Policy", "/privacy"]];

export const metadata = seo("Privacy Policy | Zam Zam Auto Consult", "How Zam Zam Auto Consult collects, uses and protects your details when you use this website.", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs(TRAIL)]} />
      <PageHero trail={TRAIL} title="Privacy Policy">
        <p>How we collect, use and protect your details when you visit this website or contact us.</p>
      </PageHero>
        <section className="section">
          <div className="container legal">
            <p className="updated">Last updated: 13 December 2026</p>
            <p>Zam Zam Auto Consult ("we", "us") sells pre-owned commercial trucks from Ratanpur, Kheda, Gujarat. This policy explains what information we handle when you use this website and how we use it.</p>

            <h2>1. Information you give us</h2>
            <p>When you use the "Send Your Requirement" form or the WhatsApp and call buttons, you may share your name, mobile number, the truck you want, your budget, city and any other details you type.</p>
            <ul>
              <li><b>Form and WhatsApp:</b> the form does not store anything on our website. It opens WhatsApp on your device with your details filled in, and they reach us only if you press Send. Your WhatsApp message is then handled under WhatsApp's own privacy policy.</li>
              <li><b>Phone calls:</b> if you call us, we see your number like any normal call.</li>
            </ul>

            <h2>2. How we use it</h2>
            <ul>
              <li>To reply to you about trucks, prices, availability, finance and visits.</li>
              <li>To arrange paperwork such as RC transfer, insurance and finance when you buy a truck from us.</li>
              <li>To keep basic records required by law for vehicle sales.</li>
            </ul>
            <p>We do not sell or rent your details to anyone. We share them only with parties needed to complete your purchase (for example a bank or finance company you choose, an insurer, or the RTO) and only with your knowledge.</p>

            <h2>3. Information collected automatically</h2>
            <p>This website does not use its own tracking or advertising cookies. Some pages load services from other companies, which may record basic technical data such as your IP address and browser type:</p>
            <ul>
              <li><b>Google Maps</b> (the location map) and <b>Google Fonts</b> (the text style), under Google's privacy policy.</li>
              <li><b>WhatsApp</b>, when you tap a WhatsApp button, under WhatsApp's privacy policy.</li>
              <li>Our website hosting provider, which may keep standard server logs for security.</li>
            </ul>

            <h2>4. How long we keep it</h2>
            <p>We keep enquiry details only as long as needed to help you, and sales records for as long as the law requires.</p>

            <h2>5. Your choices</h2>
            <p>You can ask us at any time to tell you what details we hold about you, correct them, or delete them (except records we must keep by law). You can also ask us to stop contacting you. Just call or WhatsApp us.</p>

            <h2>6. Changes to this policy</h2>
            <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>

            <h2>7. Contact us</h2>
            <p>Zam Zam Auto Consult, Ratanpur, Kheda, Gujarat, India<br />
            Imran Vahora: <a href="tel:+917801933232">+91 78019 33232</a> (call &amp; WhatsApp)<br />
            Abdul Majid Vahora: <a href="tel:+918000547010">+91 80005 47010</a> (call)</p>
          </div>
        </section>

  
    </>
  );
}
