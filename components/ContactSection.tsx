import Icon from "./Icon";
import ContactForm from "./ContactForm";
import { PHONES, SITE, wa } from "@/lib/site";

export default function ContactSection({ anim = true }: { anim?: boolean }) {
  return (
    <section className="section contact2" id="contact">
      <div className="container">
        <div className="contact2-box" data-anim={anim ? "up" : undefined}>
          <div className="contact2-info">
            <span className="eyebrow">Find Your Truck</span>
            <h2>Tell Us What You Need. We&apos;ll Find the Truck.</h2>
            <p>Share the model, budget and work you need it for. We&apos;ll call you back within 24 hours with the trucks that fit, with photos, year and price.</p>
            <ul className="c2-list">
              <li><a href={PHONES.imran.tel}><span className="c2-ico"><Icon name="phone" /></span><span><small>Call {PHONES.imran.name}</small><b>{PHONES.imran.display}</b></span></a></li>
              <li><a href={PHONES.majid.tel}><span className="c2-ico"><Icon name="phone" /></span><span><small>Call {PHONES.majid.name}</small><b>{PHONES.majid.display}</b></span></a></li>
              <li><a href={wa()}><span className="c2-ico c2-wa"><Icon name="chat" /></span><span><small>WhatsApp {PHONES.imran.name}</small><b>{PHONES.imran.display}</b></span></a></li>
              <li><a href={SITE.mapUrl} target="_blank" rel="noopener"><span className="c2-ico"><Icon name="pin" /></span><span><small>Address</small><b>Ratanpur, Kheda, Gujarat</b></span></a></li>
              <li><span className="c2-row"><span className="c2-ico"><Icon name="clock" /></span><span><small>Open</small><b>{SITE.hours}</b></span></span></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
