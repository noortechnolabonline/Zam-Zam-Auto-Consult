"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { CATEGORIES, FEATURED, TRUCKS } from "@/lib/data";
import { pickModel } from "./ContactForm";

const items = FEATURED.map((n) => TRUCKS.find((t) => t.name === n)!).filter(Boolean);

export default function FeaturedTrucks() {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="tabs" role="tablist">
        {items.map((p, i) => (
          <button key={p.name} role="tab" aria-selected={i === active} className={`tab${i === active ? " active" : ""}`} onClick={() => setActive(i)}>{p.name}</button>
        ))}
      </div>
      <div className="feat-wrap" data-anim="up">
        {items.map((p, i) => {
          const cat = CATEGORIES.find((c) => c.id === p.cat)!;
          return (
            <div key={p.name} className={`feat${i === active ? " active" : ""}`}>
              <div className="feat-img"><Image src={p.image} alt={`Used ${p.name}`} width={1200} height={675} sizes="(max-width: 900px) 100vw, 55vw" /></div>
              <div className="feat-body">
                <span className="tag">Pre-owned · {cat.name}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="spec-row">{p.quick.map(([v, k]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}</div>
                <div className="feat-btns">
                  <a href="#contact" className="btn btn-red" onClick={() => pickModel(p.name)}>Check Availability</a>
                  {p.slug ? <Link href={`/${p.slug}`} className="btn btn-line">Full Details</Link> : <Link href={`/trucks?type=${p.cat}`} className="btn btn-line">More {cat.name}</Link>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
