import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import HeroSlider from "@/components/HeroSlider";
import FeaturedTrucks from "@/components/FeaturedTrucks";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import VisitUs from "@/components/VisitUs";
import UsedNotice from "@/components/UsedNotice";
import { HOME_FAQ } from "@/lib/data";
import { seo, faqSchema } from "@/lib/seo";
import { HOME_LANGS } from "@/lib/site";

export const metadata = seo(
  "Zam Zam Auto Consult | Buy Pre-Owned Eicher & Tata Trucks in Kheda",
  "Used Eicher truck dealer in Kheda, Gujarat. Buy pre-owned Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 at Zam Zam Auto Consult, Ratanpur. Checked trucks, clean papers, easy finance. Call 78019 33232.",
  "/",
  { languages: HOME_LANGS },
);

// Business details for Google (local search, maps, "near me")
const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": "https://www.zamzam-autoconsult.online/#dealer",
  "url": "https://www.zamzam-autoconsult.online/",
  "logo": "https://www.zamzam-autoconsult.online/assets/logo/zamzam-logo-600.png",
  "image": [
    "https://www.zamzam-autoconsult.online/assets/og-image.jpg",
    "https://www.zamzam-autoconsult.online/assets/eicher/eicher-1075.webp",
    "https://www.zamzam-autoconsult.online/assets/eicher/tata-407.webp"
  ],
  "priceRange": "₹₹",
  "name": "Zam Zam Auto Consult",
  "alternateName": [
    "ZamZam Auto Consult",
    "Zamzam Autoconsult",
    "Zam Zam Autoconsult",
    "ZamZam Autoconsult Kheda",
    "Zam Zam Auto Consult Kheda",
    "ઝમઝમ ઓટો કન્સલ્ટ",
    "Abdul Majid Vahora Eicher Kheda"
  ],
  "description": "Used Eicher and Tata truck dealer in Ratanpur, Kheda, Gujarat. Checked second-hand Eicher 10.75, 10.59, 11.10 and Tata 407, LPT 709 trucks with clean papers, fair price and easy finance.",
  "telephone": "+91-78019-33232",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+91-78019-33232",
      "contactType": "sales",
      "name": "Imran Vahora",
      "areaServed": "IN",
      "availableLanguage": [
        "en",
        "gu",
        "hi"
      ]
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ratanpur",
    "addressLocality": "Kheda",
    "addressRegion": "Gujarat",
    "postalCode": "387570",
    "addressCountry": "IN"
  },
  "hasMap": "https://maps.google.com/?q=Ratanpur,+Kheda,+Gujarat,+India",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "19:00"
    }
  ],
  "areaServed": [
    {
      "@type": "City",
      "name": "Kheda"
    },
    {
      "@type": "City",
      "name": "Nadiad"
    },
    {
      "@type": "City",
      "name": "Anand"
    },
    {
      "@type": "City",
      "name": "Ahmedabad"
    },
    {
      "@type": "City",
      "name": "Vadodara"
    },
    {
      "@type": "City",
      "name": "Matar"
    },
    {
      "@type": "City",
      "name": "Mahemdabad"
    },
    {
      "@type": "City",
      "name": "Petlad"
    },
    {
      "@type": "City",
      "name": "Borsad"
    },
    {
      "@type": "City",
      "name": "Kapadvanj"
    },
    {
      "@type": "City",
      "name": "Dholka"
    },
    {
      "@type": "City",
      "name": "Gandhinagar"
    },
    {
      "@type": "City",
      "name": "Surat"
    },
    {
      "@type": "City",
      "name": "Rajkot"
    },
    {
      "@type": "City",
      "name": "Mehsana"
    },
    {
      "@type": "City",
      "name": "Bharuch"
    },
    {
      "@type": "City",
      "name": "Godhra"
    },
    {
      "@type": "State",
      "name": "Gujarat"
    }
  ],
  "brand": [
    {
      "@type": "Brand",
      "name": "Eicher"
    },
    {
      "@type": "Brand",
      "name": "Tata"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Imran Majidbhai Vahora"
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "itemCondition": "https://schema.org/UsedCondition",
      "availability": "https://schema.org/InStock",
      "itemOffered": {
        "@type": "Vehicle",
        "name": "Used Eicher 10.75",
        "brand": {
          "@type": "Brand",
          "name": "Eicher"
        },
        "vehicleConfiguration": "Commercial truck"
      }
    },
    {
      "@type": "Offer",
      "itemCondition": "https://schema.org/UsedCondition",
      "availability": "https://schema.org/InStock",
      "itemOffered": {
        "@type": "Vehicle",
        "name": "Used Eicher 10.59",
        "brand": {
          "@type": "Brand",
          "name": "Eicher"
        },
        "vehicleConfiguration": "Commercial truck"
      }
    },
    {
      "@type": "Offer",
      "itemCondition": "https://schema.org/UsedCondition",
      "availability": "https://schema.org/InStock",
      "itemOffered": {
        "@type": "Vehicle",
        "name": "Used Eicher 11.10",
        "brand": {
          "@type": "Brand",
          "name": "Eicher"
        },
        "vehicleConfiguration": "Commercial truck"
      }
    },
    {
      "@type": "Offer",
      "itemCondition": "https://schema.org/UsedCondition",
      "availability": "https://schema.org/InStock",
      "itemOffered": {
        "@type": "Vehicle",
        "name": "Used Tata 407",
        "brand": {
          "@type": "Brand",
          "name": "Tata"
        },
        "vehicleConfiguration": "Commercial truck"
      }
    },
    {
      "@type": "Offer",
      "itemCondition": "https://schema.org/UsedCondition",
      "availability": "https://schema.org/InStock",
      "itemOffered": {
        "@type": "Vehicle",
        "name": "Used Tata LPT 709",
        "brand": {
          "@type": "Brand",
          "name": "Tata"
        },
        "vehicleConfiguration": "Commercial truck"
      }
    }
  ]
};
const WEBSITE = {"@context": "https://schema.org", "@type": "WebSite", "@id": "https://www.zamzam-autoconsult.online/#website", "url": "https://www.zamzam-autoconsult.online/", "name": "Zam Zam Auto Consult", "alternateName": ["ZamZam Auto Consult", "Zamzam Autoconsult", "Zam Zam Autoconsult", "ZamZam Autoconsult Kheda", "Zam Zam Auto Consult Kheda"], "inLanguage": "en-IN", "publisher": {"@id": "https://www.zamzam-autoconsult.online/#dealer"}};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[BUSINESS, WEBSITE, faqSchema(HOME_FAQ)]} />
      <HeroSlider />

      <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>Used trucks for sale</span><span>Eicher 10.59</span><span>Eicher 10.75</span><span>Eicher 11.10</span><span>Tata 407</span><span>Tata LPT 709</span><span>Every truck checked</span><span>Clean papers &amp; RC transfer</span><span>Finance on used trucks</span><span>See the truck before you pay</span><span>Ratanpur, Kheda, Gujarat</span>
          </div>
        </div>

  

      <section className="promise" aria-label="Our promise">
          <div className="container promise-grid">
            <div><Icon name="wrench" /><b>Checked Trucks</b><span>Engine, gearbox, chassis &amp; tyres checked</span></div>
            <div><Icon name="doc" /><b>Clean Papers</b><span>RC, insurance &amp; NOC verified, transfer done for you</span></div>
            <div><Icon name="bank" /><b>Used Truck Finance</b><span>Low down payment, simple paperwork</span></div>
            <div><Icon name="truck" /><b>See Before You Pay</b><span>Inspect &amp; test drive at our yard</span></div>
          </div>
        </section>

        <section className="section sell" id="quote">
          <div className="container sell-grid">
            <div className="sell-text" data-anim="up">
              <span className="eyebrow dark">Used Truck Dealer · Ratanpur, Kheda</span>
              <h1 className="sell-title">Good Used Eicher &amp; Tata Trucks in Kheda. <span className="hl">Fair Price.</span> No Surprises.</h1>
              <p className="lead">We specialise in the trucks transporters trust most: <b>Eicher 10.59, 10.75 and 11.10</b>, and <b>Tata 407 and LPT 709</b>. Every truck is checked by us and comes with clean papers and an honest price. You see it, drive it, and only then decide.</p>
              <ul className="ticks">
                <li><b>Save lakhs</b> compared to buying a new truck</li>
                <li><b>Checked condition</b>: engine, gearbox, chassis, tyres and body</li>
                <li><b>Clean papers</b> with RC transfer handled by us</li>
                <li><b>Easy finance</b> on used trucks, with low down payment</li>
              </ul>
              <div className="sell-chips">
                <span><Icon name="users" />Trusted by transporters</span>
                <span><Icon name="pin" />Ratanpur, Kheda</span>
                <span className="hide-phone"><Icon name="shield" />No hidden charges</span>
              </div>
              <div className="sell-ctas">
                <Link href="/trucks" className="btn btn-red btn-shine">See Trucks for Sale</Link>
                <a href="https://wa.me/917801933232?text=Hi%2C%20which%20used%20Eicher%20and%20Tata%20trucks%20do%20you%20have%20right%20now%3F" className="btn btn-wa"><Icon name="chat" />Ask What's in Stock</a>
              </div>
            </div>

            <div className="intro-media" data-anim="up">
              <Image src="/assets/photos/eicher-orange.webp" width={930} height={620} alt="Used Eicher truck for sale at Zam Zam Auto Consult" sizes="(max-width: 1100px) 100vw, 50vw" />
              <a href="tel:+917801933232" className="call-card">
                <span className="call-ico"><Icon name="phone" /></span>
                <span><small>Call Imran Vahora</small><b>+91 78019 33232</b></span>
              </a>
              <div className="intro-badge"><b>15+</b><span>Years of<br />trust</span></div>
            </div>
          </div>
        </section>

        <section className="section process" id="how">
          <div className="container">
            <div className="section-head" data-anim="up">
              <span className="eyebrow dark">How It Works</span>
              <h2>Buying a Used Truck, <span className="txt-red">Made Simple</span></h2>
              <p>No running around between brokers. One call to us and we handle the truck, the price, the loan and the papers.</p>
            </div>
            <div className="steps">
              <div className="step" data-anim="up"><span className="step-no">01</span><Icon name="phone" /><h3>Tell Us Your Need</h3><p>Call or WhatsApp Imran Vahora with your load, route and budget. We tell you which trucks fit, and what is available right now.</p></div>
              <div className="step" data-anim="up" data-delay="120"><span className="step-no">02</span><Icon name="truck" /><h3>See &amp; Test Drive</h3><p>Come to our yard in Ratanpur, Kheda, look over the truck with your own mechanic if you like, and take it for a drive. No pressure to decide.</p></div>
              <div className="step" data-anim="up" data-delay="240"><span className="step-no">03</span><Icon name="calc" /><h3>Fair Price &amp; Finance</h3><p>You get one clear, final price. If you need a loan, we arrange used-truck finance with a low down payment.</p></div>
              <div className="step" data-anim="up" data-delay="360"><span className="step-no">04</span><Icon name="doc" /><h3>Papers Done, Drive Home</h3><p>We complete the RC transfer, insurance and NOC paperwork. You drive home and start earning.</p></div>
            </div>
            <div className="center" data-anim="zoom"><a href="#contact" className="btn btn-red btn-pill btn-shine">Find My Truck</a></div>
          </div>
        </section>

        <section className="section inspect" id="inspect">
          <div className="container inspect-grid">
            <div className="inspect-text" data-anim="up">
              <span className="eyebrow">Before We Sell It</span>
              <h2>Every Truck Goes Through Our Check</h2>
              <p>Buying used should not feel like a gamble. Before a truck is offered to you, we go over it part by part and tell you honestly what is good and what will need work.</p>
              <a href="https://wa.me/917801933232?text=Hi%2C%20please%20send%20photos%20and%20the%20check%20report%20of%20your%20available%20Eicher%20trucks" className="btn btn-white">Ask for Photos &amp; Report</a>
            </div>
            <ul className="check-list" data-anim="up">
              <li><Icon name="gear" /><div><b>Engine &amp; Gearbox</b><span>Starting, smoke, noise, oil leaks, clutch and gear shifting</span></div></li>
              <li><Icon name="truck" /><div><b>Chassis &amp; Suspension</b><span>Cracks, welding, springs, axles and alignment</span></div></li>
              <li><Icon name="shield" /><div><b>Brakes &amp; Steering</b><span>Air pressure, brake response, play in the steering</span></div></li>
              <li><Icon name="wrench" /><div><b>Tyres &amp; Body</b><span>Tyre life left, cabin, load body and paint</span></div></li>
              <li><Icon name="clock" /><div><b>Service History</b><span>Odometer reading and past service records where available</span></div></li>
              <li><Icon name="doc" /><div><b>Papers &amp; Ownership</b><span>RC, insurance, fitness, permit, tax and loan NOC</span></div></li>
            </ul>
          </div>
        </section>

        <section className="section why" id="why">
          <div className="container">
            <div className="section-head" data-anim="up">
              <span className="eyebrow dark">Why Zam Zam</span>
              <h2>Why Buy Your Used Truck <span className="txt-red">From Us</span></h2>
            </div>
            <div className="why2">
              <div className="why2-media" data-anim="up">
                <Image src="/assets/photos/eicher-pro-3015-poster.webp" width={415} height={739} alt="Eicher Pro 3015 truck" sizes="(max-width: 1100px) 100vw, 50vw" />
                <div className="why2-quote"><b>“</b>Right truck. Fair price. Honest word.<b>”</b></div>
              </div>
              <ol className="why2-list">
                <li data-anim="up"><span className="why2-no">01</span><div><h3>Specialists in Five Trucks</h3><p>We deal mainly in Eicher 10.59, 10.75, 11.10 and Tata 407, LPT 709, so we know every weak point, fair price and good year of each one.</p></div></li>
                <li data-anim="up" data-delay="100"><span className="why2-no">02</span><div><h3>We Tell You the Faults Too</h3><p>Every used truck has some wear. We point it out before you buy, so there are no surprises after.</p></div></li>
                <li data-anim="up" data-delay="200"><span className="why2-no">03</span><div><h3>One Fair, Final Price</h3><p>Priced on real condition and market value. No hidden charges added when it is time to pay.</p></div></li>
                <li data-anim="up" data-delay="300"><span className="why2-no">04</span><div><h3>Papers Handled End to End</h3><p>RC transfer, insurance, NOC and finance paperwork done by us, so the truck is legally yours, fast.</p></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container">
            <h2 className="glance-title" data-anim="up">Zam Zam at a Glance</h2>
            <div className="stats-grid">
              <div className="stat" data-anim="up"><b data-count="1500">0</b><i>+</i><span>Used Trucks Sold</span></div>
              <div className="stat" data-anim="up" data-delay="100"><b data-count="1200">0</b><i>+</i><span>Happy Customers</span></div>
              <div className="stat" data-anim="up" data-delay="200"><b data-count="15">0</b><i>+</i><span>Years of Trust</span></div>
              <div className="stat" data-anim="up" data-delay="300"><b data-count="24">0</b><i>h</i><span>Callback Promise</span></div>
            </div>
          </div>
        </section>

  

      {/* ===== TRUCKS WE SELL ===== */}
      <section className="section featured" id="models">
        <div className="container">
          <div className="section-head split" data-anim="up">
            <div>
              <span className="eyebrow dark">Trucks We Sell</span>
              <h2>Our Main Trucks: Eicher &amp; Tata</h2>
            </div>
            <p>These five are what we sell most. Pick a model and ask us what is in stock today, with year, kilometres, photos and price.</p>
          </div>
          <FeaturedTrucks />
          <div className="buy-promise" data-anim="up">
            <span><Icon name="wrench" />Checked condition</span>
            <span><Icon name="doc" />Clean papers</span>
            <span><Icon name="bank" />Easy finance</span>
            <span><Icon name="truck" />Test drive</span>
            <Link href="/trucks" className="btn btn-blue">See All Trucks for Sale</Link>
          </div>
          <UsedNotice />
        </div>
      </section>

      {/* ===== CUSTOMER STORIES ===== */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-head" data-anim="up">
            <span className="eyebrow dark">Customer Stories</span>
            <h2>What Our Customers Say</h2>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="section faq" id="faq">
        <div className="container faq-wrap">
          <h2 className="faq-title" data-anim="up">Frequently Asked <span className="txt-red">Questions</span></h2>
          <div className="faq-list" data-anim="up">
            {HOME_FAQ.map(([q, a], i) => (
              <details key={q} className="faq-item" open={i === 0}>
                <summary>{q}</summary>
                <div className="faq-body"><p dangerouslySetInnerHTML={{ __html: a }} /></div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section areas" id="areas">
          <div className="container areas-grid">
            <div className="areas-text" data-anim="up">
              <span className="eyebrow dark">Used Eicher Near You</span>
              <h2>Your Local Used Eicher &amp; Tata Truck Dealer in Kheda</h2>
              <p>Searching for a <b>used Eicher near me</b>? Our yard in <b>Ratanpur, Kheda</b> is an easy drive from Nadiad, Anand and Ahmedabad. Transporters across central Gujarat come to us for good second-hand <b>Eicher 10.75, Eicher 10.59, Eicher 11.10, Tata 407</b> and <b>Tata LPT 709</b> trucks at a fair price.</p>
              <p>Not sure it's worth the trip? WhatsApp us first and we'll send photos, year and price, so you only travel for the right truck.</p>
              <div className="gu-box" lang="gu">
                <h3>ખેડામાં સેકન્ડ હેન્ડ આઈશર અને ટાટા ટ્રક</h3>
                <p>રતનપુર, ખેડા ખાતે અમારા યાર્ડ પર ચેક કરેલી જૂની આઈશર 10.75, 10.59, 11.10 અને ટાટા 407, LPT 709 ટ્રક વાજબી ભાવે મળે છે. ખેડા, નડિયાદ, આણંદ અને અમદાવાદના ગ્રાહકો માટે RC ટ્રાન્સફર અને ફાઇનાન્સની સુવિધા. બધી ટ્રક સેકન્ડ હેન્ડ છે, નવી કે ફર્સ્ટ ઓનર નથી. ફોન / વોટ્સએપ: <a href="tel:+917801933232">78019 33232</a></p>
          <p style={{ marginTop: 8 }}><Link href="/gu">ગુજરાતીમાં આખી માહિતી વાંચો →</Link></p>
              </div>
              <a href="https://wa.me/917801933232?text=Hi%2C%20I%20am%20looking%20for%20a%20used%20Eicher%20truck%20near%20me." className="btn btn-wa"><Icon name="chat" />Ask What's Available</a>
            </div>
            <div className="areas-list" data-anim="up">
              <h3>Buyers come to us from</h3>
              <ul>
                <li><Link href="/used-eicher-trucks-kheda">Kheda</Link></li><li><Link href="/used-eicher-trucks-nadiad">Nadiad</Link></li><li><Link href="/used-eicher-trucks-anand">Anand</Link></li><li><Link href="/used-eicher-trucks-ahmedabad">Ahmedabad</Link></li><li>Vadodara</li><li>Matar</li><li>Mahemdabad</li><li>Petlad</li><li>Borsad</li><li>Kapadvanj</li><li>Dholka</li><li>Gandhinagar</li>
              </ul>
              <p className="areas-note">and other towns across Gujarat.</p>
            </div>
          </div>
        </section>

  

      <VisitUs />
      <ContactSection />
    </>
  );
}
