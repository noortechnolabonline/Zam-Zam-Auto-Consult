import Icon from "./Icon";
import { PHONES, SITE } from "@/lib/site";

export default function VisitUs() {
  return (
    <section className="dealers" id="dealers">
      <div className="dealer-card">
        <span className="eyebrow">Visit Us</span>
        <h2>{SITE.name}</h2>
        <p className="dealer-name">Imran Abdulmajid Vahora</p>
        <ul className="dealer-info">
          <li><Icon name="pin" />Ratanpur, Kheda, Gujarat, India</li>
          <li><Icon name="phone" />{PHONES.imran.display} ({PHONES.imran.name}, call &amp; WhatsApp)</li>
          <li><Icon name="phone" />{PHONES.majid.display} ({PHONES.majid.name}, call)</li>
          <li><Icon name="clock" />Mon – Sat: 9:00 AM – 7:00 PM</li>
        </ul>
        <a href={SITE.mapUrl} target="_blank" rel="noopener" className="btn btn-white">Get Directions</a>
      </div>
      <div className="dealer-map">
        <div className="map-box"><iframe title="Zam Zam Auto Consult location: Ratanpur, Kheda" src={SITE.mapEmbed} width={800} height={400} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
        <a href={SITE.mapUrl} target="_blank" rel="noopener" className="map-open"><Icon name="pin" />Open in Google Maps</a>
      </div>
    </section>
  );
}
