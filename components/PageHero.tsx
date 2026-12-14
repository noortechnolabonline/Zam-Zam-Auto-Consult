import Link from "next/link";
import type { ReactNode } from "react";

export default function PageHero({ trail, title, children, className = "" }: { trail: [string, string][]; title: string; children?: ReactNode; className?: string }) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="container">
        <p className="crumbs">
          {trail.map(([name, href], i) => i < trail.length - 1
            ? <span key={href}><Link href={href}>{name}</Link> / </span>
            : <span key={href}>{name}</span>)}
        </p>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
