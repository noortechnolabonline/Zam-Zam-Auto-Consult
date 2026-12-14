"use client";
// Trucks page: category tabs + cards. Links like /trucks?type=tata open on that tab, then the address is tidied.
import Link from "next/link";
import Image from "next/image";
import { Fragment, useEffect, useState } from "react";
import Icon from "./Icon";
import { CATEGORIES, TRUCKS, type Truck } from "@/lib/data";
import { PHONES, wa } from "@/lib/site";

type Cat = "all" | Truck["cat"];

export default function TruckCatalog() {
  const [cat, setCat] = useState<Cat>("all");

  useEffect(() => {
    const t = new URLSearchParams(location.search).get("type") as Cat | null;
    if (t && CATEGORIES.some((c) => c.id === t)) setCat(t);
    if (location.search) history.replaceState(history.state, "", location.pathname);
  }, []);

  return (
    <>
      <div className="filter-bar">
        <div className="container">
          <div className="tabs" role="tablist">
            {([["all", "All Trucks"], ...CATEGORIES.map((c) => [c.id, c.name])] as [Cat, string][]).map(([id, name]) => (
              <button key={id} role="tab" aria-selected={cat === id} className={`tab${cat === id ? " active" : ""}`} onClick={() => setCat(id)}>{name}</button>
            ))}
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="catalog">
            {CATEGORIES.filter((c) => cat === "all" || c.id === cat).map((c) => (
              <Fragment key={c.id}>
                <h2 className="cat-title">{c.name}</h2>
                {TRUCKS.filter((p) => p.cat === c.id).map((p) => (
                  <article key={p.name} className="p-card reveal anim-up in">
                    <div className="p-img">
                      <Image src={p.image} alt={`Used ${p.name}`} width={800} height={500} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                      {p.badge && <span className="badge">{p.badge}</span>}
                    </div>
                    <div className="p-body">
                      <span className="tag">Pre-owned · {c.name}</span>
                      <h3>{p.slug ? <Link href={`/${p.slug}`}>{p.name}</Link> : p.name}</h3>
                      <p>{p.desc}</p>
                      <div className="spec-row">{p.quick.map(([v, k]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}</div>
                      <div className="p-actions">
                        <a href={wa(`Hi, do you have a used ${p.name} for sale? Please share year, km, photos and price.`)} className="btn btn-red"><Icon name="chat" />Check Availability</a>
                        <a href={PHONES.imran.tel} className="btn btn-line" aria-label={`Call about ${p.name}`}><Icon name="phone" />Call</a>
                      </div>
                    </div>
                  </article>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
