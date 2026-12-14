"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

// SAMPLE reviews with demo names: replace with real customer reviews.
const REVIEWS = [
  { text: "Bought a used Eicher 10.75 from Zam Zam. They showed me every small fault before I paid. Truck is running perfectly and I saved a lot over a new one.", name: "Rameshbhai Patel", role: "Transporter, Nadiad" },
  { text: "Bought an Eicher 11.10 and a Tata 709 through them. Papers and RC transfer were done in days, and the finance was very quick.", name: "Imran Shaikh", role: "Fleet Owner, Kheda" },
  { text: "I wanted a Tata 407 for local delivery on a tight budget. They found me a good one and let my mechanic check it first.", name: "Sureshbhai Desai", role: "Delivery Business, Anand" },
  { text: "My first truck, an Eicher 10.59. Buying used scared me, but they explained everything honestly and arranged the loan.", name: "Salim Vohra", role: "Business Owner, Ahmedabad" },
  { text: "Fair price, no drama. The truck was exactly as they described on the phone. Will buy again from them.", name: "Rajesh Yadav", role: "Transporter, Vadodara" },
];
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

export default function Testimonials() {
  const [pos, setPos] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const perView = () => (innerWidth <= 640 ? 1 : innerWidth <= 1100 ? 2 : 3);
  const move = (d: number) => setPos((p) => { const max = REVIEWS.length - perView(); return p + d > max ? 0 : Math.max(0, p + d); });

  useEffect(() => {
    const el = track.current;
    if (!el?.children[0]) return;
    el.style.transform = `translateX(-${pos * ((el.children[0] as HTMLElement).offsetWidth + 24)}px)`;
  }, [pos]);
  useEffect(() => { const r = () => move(0); addEventListener("resize", r); return () => removeEventListener("resize", r); }, []);

  return (
    <>
      <div className="t-slider" data-anim="up">
        <div className="t-track" ref={track}>
          {REVIEWS.map((r) => (
            <blockquote key={r.name} className="t-card"><p>“{r.text}”</p><footer><span className="avatar">{initials(r.name)}</span><div><b>{r.name}</b><small>{r.role}</small></div></footer></blockquote>
          ))}
        </div>
      </div>
      <div className="t-nav"><button onClick={() => move(-1)} aria-label="Previous"><Icon name="left" /></button><button onClick={() => move(1)} aria-label="Next"><Icon name="right" /></button></div>
    </>
  );
}
