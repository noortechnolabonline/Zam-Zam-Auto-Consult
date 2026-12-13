"use client";
// Site-wide behaviour that works on plain page markup:
// scroll-in animations, number counters, one-open FAQ, clean section links (no #id in the address bar)
// and the floating WhatsApp / back-to-top buttons.
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { wa } from "@/lib/site";

const scrollToId = (id: string, smooth = true) => {
  const el = id && document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  // images loading during the scroll can move the section; land exactly on it afterwards
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  let moved = false;
  const stop = () => (moved = true);
  ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stop, { once: true, passive: true }));
  [700, 1400].forEach((t) => setTimeout(() => {
    if (!moved && Math.abs(el.getBoundingClientRect().top - pad) > 30) el.scrollIntoView({ behavior: "auto", block: "start" });
  }, t));
  return true;
};

export default function Enhancements() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);

  // Reveal-on-scroll + counters + FAQ, re-run on every page
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-anim], .p-card")];
    els.forEach((el) => {
      el.classList.add("reveal", "anim-" + (el.dataset.anim || "up"));
      if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms";
    });
    const counters = [...document.querySelectorAll<HTMLElement>("[data-count]")];
    const tick = () => {
      els.forEach((el) => { if (!el.classList.contains("in") && el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add("in"); });
      counters.forEach((el) => {
        if (el.dataset.done || el.getBoundingClientRect().top > innerHeight * 0.9) return;
        el.dataset.done = "1";
        const target = +(el.dataset.count || 0), start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1800, 1);
          el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    const faqs = [...document.querySelectorAll<HTMLDetailsElement>(".faq-item")];
    const onToggle = (e: Event) => { const d = e.target as HTMLDetailsElement; if (d.open) faqs.forEach((o) => o !== d && (o.open = false)); };
    faqs.forEach((d) => d.addEventListener("toggle", onToggle));
    tick();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    const t = setTimeout(tick, 400);
    return () => {
      removeEventListener("scroll", tick); removeEventListener("resize", tick); clearTimeout(t);
      faqs.forEach((d) => d.removeEventListener("toggle", onToggle));
    };
  }, [pathname]);

  // Arrived with #section (e.g. /#faq from another page): land on it, then tidy the address
  useEffect(() => {
    if (!location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const t = setTimeout(() => { scrollToId(id, false); history.replaceState(history.state, "", location.pathname + location.search); }, 80);
    return () => clearTimeout(t);
  }, [pathname]);

  // Same-page section links scroll smoothly without adding #id to the address bar
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const url = new URL(a.href, location.href);
      if (!url.hash || url.origin !== location.origin || url.pathname !== location.pathname) return;
      if (scrollToId(decodeURIComponent(url.hash.slice(1)))) e.preventDefault();
    };
    document.addEventListener("click", onClick, true);
    const onScroll = () => setShowTop(scrollY > 700);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { document.removeEventListener("click", onClick, true); removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <>
      <a href={wa()} className="whatsapp" aria-label="Chat on WhatsApp"><Icon name="chat" /></a>
      <button className={`to-top${showTop ? " show" : ""}`} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}><Icon name="up" /></button>
    </>
  );
}
