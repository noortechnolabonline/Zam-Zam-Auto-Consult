// Gujarati page for local Gujarati searches (ખેડા, નડિયાદ, આણંદ, અમદાવાદ, ગુજરાત)
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { MODELS } from "@/lib/data";
import { HOME_LANGS, PHONES, SITE, wa } from "@/lib/site";
import { seo, breadcrumbs, faqSchema } from "@/lib/seo";

const TITLE = "ઝમઝમ ઓટો કન્સલ્ટ | ખેડામાં સેકન્ડ હેન્ડ આઈશર અને ટાટા ટ્રક";
const DESC = "રતનપુર, ખેડામાં જૂની (સેકન્ડ હેન્ડ) આઈશર 10.75, 10.59, 11.10 અને ટાટા 407, LPT 709 ટ્રક વાજબી ભાવે. ચેક કરેલી ટ્રક, ક્લીન પેપર્સ, RC ટ્રાન્સફર અને ફાઇનાન્સ. ફોન: 78019 33232.";

export const metadata = seo(TITLE, DESC, "/gu", { languages: HOME_LANGS, locale: "gu_IN" });

const GU_NAMES: Record<string, [string, string]> = {
  "used-eicher-10-75": ["આઈશર 10.75", "શહેર અને નજીકના ગામ-શહેર માટે ઓલ-રાઉન્ડર ટ્રક. રીસેલ વેલ્યુ સારી."],
  "used-eicher-10-59": ["આઈશર 10.59", "હલકી અને ચલાવવામાં સરળ. લોકલ માલ માટે ઓછા ખર્ચની પહેલી ટ્રક."],
  "used-eicher-11-10": ["આઈશર 11.10", "મોટી બોડી અને મજબૂત એન્જિન. ભારે માલ અને લાંબા રૂટ માટે."],
  "used-tata-407": ["ટાટા 407", "મજબૂત અને સાદી નાની ટ્રક. લોકલ ડિલિવરી અને રોજના માર્કેટ માટે."],
  "used-tata-lpt-709": ["ટાટા LPT 709", "નિયમિત માલ પરિવહન માટે ભરોસાપાત્ર મીડિયમ ટ્રક."],
};

const WHY: [string, string][] = [
  ["ચેક કરેલી ટ્રક", "એન્જિન, ગિયરબોક્સ, ચેસિસ, બ્રેક, ટાયર અને બોડી – દરેક ટ્રક વેચતા પહેલાં અમે જાતે તપાસીએ છીએ."],
  ["ક્લીન પેપર્સ અને RC ટ્રાન્સફર", "RC, વીમો, ફિટનેસ, પરમિટ અને લોન NOC ચેક કરીને નામ ટ્રાન્સફર અમે કરી આપીએ છીએ."],
  ["વાજબી અને એક જ ભાવ", "ટ્રકની સાચી હાલત પ્રમાણે ભાવ. પછીથી કોઈ છુપો ચાર્જ નહીં."],
  ["સરળ ફાઇનાન્સ", "બેંક અને ફાઇનાન્સ કંપની દ્વારા જૂની ટ્રક પર લોન, ઓછા ડાઉન પેમેન્ટ સાથે."],
  ["પહેલાં જુઓ, પછી ખરીદો", "રતનપુર, ખેડાના યાર્ડ પર ટ્રક જુઓ, તમારા મિકેનિક સાથે ચેક કરાવો અને ટેસ્ટ ડ્રાઇવ કરો."],
];

const FAQ: [string, string][] = [
  ["શું તમારી ટ્રક નવી છે કે ફર્સ્ટ ઓનર છે?", "ના. અમારી બધી ટ્રક સેકન્ડ હેન્ડ (જૂની) છે – નવી નથી અને ફર્સ્ટ ઓનર નથી. દરેક ટ્રકનું વર્ષ, કિલોમીટર, કેટલા માલિક રહ્યા અને હાલત ખરીદી પહેલાં જણાવીએ છીએ."],
  ["ખેડામાં જૂની આઈશર ટ્રક ક્યાં મળે?", "ઝમઝમ ઓટો કન્સલ્ટ, રતનપુર, ખેડા. અમે મુખ્યત્વે આઈશર 10.75, 10.59, 11.10 અને ટાટા 407, LPT 709 વેચીએ છીએ. આજે કઈ ટ્રક છે તે જાણવા ઈમરાન વહોરાને 78019 33232 પર ફોન કરો."],
  ["શું અમદાવાદ, આણંદ અને નડિયાદના ગ્રાહકોને પણ વેચો છો?", "હા. ખેડા, નડિયાદ, આણંદ, અમદાવાદ, વડોદરા અને આખા ગુજરાતના ગ્રાહકો અમારી પાસેથી ટ્રક ખરીદે છે. પહેલાં વોટ્સએપ પર ફોટો અને ભાવ મોકલીએ છીએ."],
  ["જૂની ટ્રક પર ફાઇનાન્સ મળશે?", "હા. બેંક અને ફાઇનાન્સ કંપની દ્વારા જૂની કોમર્શિયલ ટ્રક પર લોન કરાવી આપીએ છીએ."],
];

const AREAS = ["ખેડા", "નડિયાદ", "આણંદ", "અમદાવાદ", "વડોદરા", "માતર", "મહેમદાવાદ", "પેટલાદ", "બોરસદ", "કપડવંજ", "ધોળકા", "ગાંધીનગર"];
const TRAIL: [string, string][] = [["Home", "/"], ["ગુજરાતી", "/gu"]];

export default function GujaratiPage() {
  return (
    <div lang="gu" className="gu-page">
      <JsonLd data={[breadcrumbs(TRAIL), faqSchema(FAQ)]} />
      <PageHero trail={TRAIL} title="ખેડામાં સેકન્ડ હેન્ડ આઈશર અને ટાટા ટ્રક">
        <p><b>ઝમઝમ ઓટો કન્સલ્ટ (ZamZam Auto Consult)</b>, રતનપુર, ખેડા – જૂનું અને જાણીતું નામ. ઈમરાન અબ્દુલમજીદ વહોરા અને અબ્દુલ મજીદ વહોરા દ્વારા ચાલતી અમારી દુકાને ચેક કરેલી જૂની આઈશર અને ટાટા ટ્રક વાજબી ભાવે મળે છે.</p>
        <div className="city-ctas">
          <a href={wa("નમસ્તે, મારે જૂની આઈશર / ટાટા ટ્રક લેવી છે. કઈ ટ્રક છે તેના ફોટો અને ભાવ મોકલશો.")} className="btn btn-wa"><Icon name="chat" />વોટ્સએપ પર ફોટો અને ભાવ</a>
          <a href={PHONES.imran.tel} className="btn btn-red"><Icon name="phone" />ફોન કરો: {PHONES.imran.short}</a>
        </div>
      </PageHero>

      <section className="section city-models">
        <div className="container">
          <h2 className="city-h2">અમારી મુખ્ય સેકન્ડ હેન્ડ ટ્રક</h2>
          <div className="city-model-grid">
            {MODELS.map((m) => (
              <Link key={m.slug} className="city-model" href={`/${m.slug}`}>
                <Image src={m.img} alt={`જૂની ${GU_NAMES[m.slug][0]} ટ્રક - ખેડા`} width={560} height={373} sizes="(max-width: 640px) 50vw, 20vw" />
                <span><b>જૂની {GU_NAMES[m.slug][0]}</b><small>{GU_NAMES[m.slug][1]}</small></span>
              </Link>
            ))}
          </div>
          <div className="used-notice" role="note">
            <Icon name="shield" />
            <p><b>બધી ટ્રક સેકન્ડ હેન્ડ છે.</b> અમારી કોઈ ટ્રક નવી નથી અને ફર્સ્ટ ઓનર નથી – દરેક ટ્રક પહેલાં કોઈના નામે હતી, ક્યારેક એક કરતાં વધુ માલિક. ઝમઝમ ઓટો કન્સલ્ટ સ્વતંત્ર જૂની ટ્રકના વેપારી છે, આઈશર કે ટાટાના અધિકૃત (ઓથોરાઇઝ્ડ) ડીલર નથી.</p>
          </div>
        </div>
      </section>

      <section className="section city-why">
        <div className="container city-why-grid">
          <div>
            <h2 className="city-h2">ઝમઝમ ઓટો કન્સલ્ટ પાસેથી કેમ ખરીદવું?</h2>
            <ul className="city-why-list">{WHY.map(([h, p]) => <li key={h}><Icon name="check" /><div><h3>{h}</h3><p>{p}</p></div></li>)}</ul>
          </div>
          <div className="city-visit">
            <h3>અમારો સંપર્ક</h3>
            <p><Icon name="pin" />રતનપુર, ખેડા, ગુજરાત 387570</p>
            <p><Icon name="clock" />સોમ – શનિ, સવારે 9 થી સાંજે 7</p>
            <p><Icon name="phone" /><a href={PHONES.imran.tel}>ઈમરાન વહોરા: {PHONES.imran.short}</a></p>
            <p><Icon name="chat" /><a href={wa()}>વોટ્સએપ: {PHONES.imran.short}</a></p>
            <a href={SITE.mapUrl} target="_blank" rel="noopener" className="btn btn-blue full"><Icon name="pin" />રસ્તો જુઓ (Google Maps)</a>
          </div>
        </div>
      </section>

      <section className="section areas">
        <div className="container">
          <div className="areas-list">
            <h3>આ વિસ્તારોના ગ્રાહકો અમારી પાસેથી ટ્રક ખરીદે છે</h3>
            <ul>{AREAS.map((a) => <li key={a}>{a}</li>)}</ul>
            <p className="areas-note">અને આખા ગુજરાતમાંથી.</p>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="container faq-wrap">
          <h2 className="faq-title">વારંવાર પૂછાતા પ્રશ્નો</h2>
          <div className="faq-list">
            {FAQ.map(([q, a], i) => <details key={q} className="faq-item" open={i === 0}><summary>{q}</summary><div className="faq-body"><p>{a}</p></div></details>)}
          </div>
          <p className="city-others"><Link href="/">Read in English →</Link> · <Link href="/trucks">Trucks for Sale</Link> · <Link href="/contact">Contact</Link></p>
        </div>
      </section>
    </div>
  );
}
