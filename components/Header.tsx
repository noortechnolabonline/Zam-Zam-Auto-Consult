"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon, { type IconName } from "./Icon";
import { CATEGORIES } from "@/lib/data";
import { PHONES, SITE, wa } from "@/lib/site";

const LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/buy-used-eicher-truck", label: "Buying Guide", icon: "doc" },
  { href: "/about", label: "About Us", icon: "shield" },
  { href: "/#faq", label: "FAQ", icon: "chat" },
  { href: "/contact", label: "Contact", icon: "phone" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // close the phone menu when the page changes
  useEffect(() => { setOpen(false); setMegaOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const setHdr = () => ref.current && document.documentElement.style.setProperty("--hdr", ref.current.offsetHeight + "px");
    const onScroll = () => setSolid(window.scrollY > 40);
    setHdr(); onScroll();
    window.addEventListener("resize", setHdr);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("resize", setHdr); window.removeEventListener("scroll", onScroll); };
  }, []);

  const trucksActive = pathname === "/trucks" || pathname.startsWith("/used-");
  const close = () => setOpen(false);

  return (
    <>
      <header className={`header${solid ? " solid" : ""}`} id="header" ref={ref}>
        <div className="container header-inner">
          <Link href="/" className="logo logo-img" aria-label={`${SITE.name} home`}>
            <Image src="/assets/logo/zamzam-logo-600.webp" width={600} height={196} sizes="200px" alt="ZamZam Auto Consult" priority />
          </Link>
          <span className="dealer-tag"><b>EICHER · TATA</b><small>Pre-Owned Truck Experts</small></span>

          <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main menu">
            <div className="nav-top"><span>Menu</span><button type="button" className="nav-close" onClick={close} aria-label="Close menu"><Icon name="x" /></button></div>
            <ul>
              <li className={`has-mega${megaOpen ? " open" : ""}`}>
                <Link href="/trucks" className={trucksActive ? "active" : undefined}
                  onClick={(e) => { if (window.innerWidth <= 900) { e.preventDefault(); setMegaOpen((v) => !v); } }}>
                  <span className="nav-ico"><Icon name="truck" /></span><span>Trucks for Sale</span> <Icon name="down" className="i caret" />
                </Link>
                <div className="mega">
                  {CATEGORIES.map((c) => (
                    <Link key={c.id} href={`/trucks?type=${c.id}`} className="mega-card" onClick={close}>
                      <Image src={c.image} alt={c.name} width={300} height={180} sizes="(max-width: 900px) 54px, 220px" />
                      <span>{c.name}</span>
                    </Link>
                  ))}
                </div>
              </li>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={pathname === l.href ? "active" : undefined} onClick={close}>
                    <span className="nav-ico"><Icon name={l.icon} /></span><span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="nav-foot">
              <a href={PHONES.imran.tel} className="btn btn-red full"><Icon name="phone" />Call {PHONES.imran.name}</a>
              <a href={PHONES.majid.tel} className="btn btn-blue full"><Icon name="phone" />Call {PHONES.majid.name}</a>
              <a href={wa()} className="btn btn-wa full"><Icon name="chat" />WhatsApp {PHONES.imran.name}</a>
              <p><Icon name="pin" />Ratanpur, Kheda, Gujarat</p>
            </div>
          </nav>

          <a href={PHONES.imran.tel} className="btn btn-red header-cta btn-shine" title={`Call ${PHONES.imran.name}`}><Icon name="phone" />Call: {PHONES.imran.short}</a>
          <button className={`menu-toggle${open ? " open" : ""}`} onClick={() => setOpen((v) => !v)} aria-label="Open menu" aria-expanded={open}><span /><span /><span /></button>
        </div>
      </header>
      <div className="nav-backdrop" onClick={close} />
    </>
  );
}
