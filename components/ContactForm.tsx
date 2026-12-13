"use client";
// Requirement form: opens WhatsApp to Imran Vahora with every detail filled in. Nothing is stored.
import { useEffect, useState, type FormEvent } from "react";
import Icon from "./Icon";
import { CATEGORIES, TRUCKS } from "@/lib/data";
import { wa } from "@/lib/site";

const EVENT = "zz:pick-model";
/** Pre-select a truck in the form (used by "Check Availability" buttons) */
export const pickModel = (name: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: name }));

const INTENTS = ["Price & availability", "Help choosing a truck", "Used truck finance", "Book a visit / test drive"];

export default function ContactForm() {
  const [model, setModel] = useState("");
  const [intent, setIntent] = useState(INTENTS[0]);
  const [sent, setSent] = useState<string | null>(null);

  useEffect(() => {
    const on = (e: Event) => { setModel((e as CustomEvent<string>).detail); setIntent(INTENTS[0]); };
    addEventListener(EVENT, on);
    return () => removeEventListener(EVENT, on);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim() || "-";
    const text = [
      "Hi Imran Vahora, I am looking for a used truck.", "",
      `Name: ${v("name")}`, `Mobile: ${v("phone")}`, `I need: ${v("intent")}`,
      `Truck: ${model || "Not decided yet"}`, `Details: ${v("message")}`, "",
      "(Sent from the Zam Zam Auto Consult website)",
    ].join("\n");
    const url = wa(text);
    const win = window.open(url, "_blank");
    if (win) win.opener = null; else location.href = url;
    setSent(url);
  };

  return (
    <form className="contact2-form" id="contactForm" onSubmit={submit}>
      <h3>Send Your Requirement</h3>
      <div className="row">
        <div className="field"><input type="text" name="name" id="f-name" placeholder=" " required autoComplete="name" /><label htmlFor="f-name">Full Name</label></div>
        <div className="field"><input type="tel" name="phone" id="f-phone" placeholder=" " pattern="[0-9+ ]{10,14}" required autoComplete="tel" /><label htmlFor="f-phone">Mobile Number</label></div>
      </div>
      <div className="field">
        <select name="intent" id="f-intent" required value={intent} onChange={(e) => setIntent(e.target.value)}>
          {INTENTS.map((i) => <option key={i}>{i}</option>)}
        </select>
        <label htmlFor="f-intent">I need</label>
      </div>
      <div className="field">
        <select name="model" id="f-model" value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="">Not decided yet</option>
          {CATEGORIES.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {TRUCKS.filter((t) => t.cat === c.id).map((t) => <option key={t.name}>{t.name}</option>)}
            </optgroup>
          ))}
          <option>Other model</option>
          <option>Not sure, please suggest</option>
        </select>
        <label htmlFor="f-model">Truck you want</label>
      </div>
      <div className="field"><textarea name="message" id="f-msg" rows={3} placeholder=" " /><label htmlFor="f-msg">Budget, year, city or type of work</label></div>
      <label className="consent"><input type="checkbox" required /> I agree to be contacted by Zam Zam Auto Consult by phone or WhatsApp. Your details will open in WhatsApp, ready to send to Imran Vahora.</label>
      <button type="submit" className="btn btn-wa full btn-shine"><Icon name="chat" />Send on WhatsApp</button>
      <p className="form-msg" aria-live="polite">{sent && <>Opening WhatsApp with your details. If it did not open, <a href={sent} target="_blank" rel="noopener">tap here to send</a>.</>}</p>
    </form>
  );
}
