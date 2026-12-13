"use client";
// Poster banners that fade automatically: wide posters on desktop, tall posters on phones.
import { useEffect, useRef, useState } from "react";

const SLIDES = [
  { tall: "/assets/hero/eicher-1110.webp", wide: "/assets/hero/eicher-1110-wide.webp", alt: "Eicher 1110 truck: powerful engine, strong build, comfortable cabin" },
  { tall: "/assets/hero/eicher-pro-3019-v3.jpg", wide: "/assets/hero/eicher-pro-3019-wide.jpg", alt: "Eicher Pro 3019 cargo truck: bigger load, brighter tomorrow" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  // On phones the banner takes the exact shape of the poster on show, so there are no empty bands
  useEffect(() => {
    const el = hero.current;
    if (!el) return;
    const fit = () => {
      const img = el.querySelectorAll("img")[current];
      if (innerWidth <= 768 && img?.naturalWidth) el.style.setProperty("height", (el.clientWidth * img.naturalHeight) / img.naturalWidth + "px", "important");
      else el.style.removeProperty("height");
    };
    const imgs = [...el.querySelectorAll("img")];
    imgs.forEach((i) => i.addEventListener("load", fit));
    fit();
    addEventListener("resize", fit);
    return () => { removeEventListener("resize", fit); imgs.forEach((i) => i.removeEventListener("load", fit)); };
  }, [current]);

  return (
    <section className="hero hero-posters" id="hero" ref={hero}>
      <div className="hero-slides">
        {SLIDES.map((s, i) => (
          <div key={s.tall} className={`hero-slide poster${i === current ? " active" : ""}`} style={{ "--poster": `url('${s.tall}')` } as React.CSSProperties}>
            <picture>
              <source media="(min-width: 769px)" srcSet={s.wide} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.tall} alt={s.alt} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
            </picture>
          </div>
        ))}
      </div>
    </section>
  );
}
