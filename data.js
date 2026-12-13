// ===== Trucks used by the home page and products page =====

// Site root, worked out from where this file lives, so pages in sub-folders (/trucks/, /privacy/) find images and links.
const BASE = (document.currentScript && document.currentScript.src.replace(/data\.js[^/]*$/, "")) || "";
// Edit this file to change models, text and photos.

// YOUR OWN PHOTOS: copy them into assets/eicher/ using the file names below (see assets/eicher/README.txt),
// then add each file name to this list, e.g. ["eicher-1075.jpg", "tata-407.jpg"].
// A model with no photo shows a clean branded card with its name until you add one.
const MY_PHOTOS = ["pro-2059xp.webp", "eicher-1059.webp", "eicher-1075.webp", "eicher-1110.webp", "tata-407.webp", "tata-lpt-709.webp"];

// Free placeholder photos (Unsplash), only for the "more models" category
const unsplash = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80&sharp=15`;

const CATEGORIES = [
  { id: "eicher", name: "Eicher Trucks", sub: "10.75 · 10.59 · 11.10", file: "cat-eicher.jpg", ph: "assets/hero/eicher-1110-wide.webp" },
  { id: "tata", name: "Tata Trucks", sub: "407 · LPT 709", file: "cat-tata.jpg", ph: "assets/eicher/tata-407.webp" },
  { id: "more", name: "More Eicher Models", sub: "Pro series on request", file: "cat-more.jpg", ph: "assets/eicher/pro-2059xp.webp" },
];

// Trucks we sell. GVW values are indicative – confirm with each truck's RC / spec sheet.
const PRODUCTS = [
  { cat: "eicher", name: "Eicher 10.75", page: "used-eicher-10-75", file: "eicher-1075.webp", ph: null, badge: "Top Seller",
    desc: "The all-rounder. More power and load than the 10.59 for city and nearby-town trips. Strong resale value and parts available everywhere.",
    quick: [["~7.5 T", "GVW class"], ["Diesel", "Fuel"], ["City & town", "Best for"]] },
  { cat: "eicher", name: "Eicher 10.59", page: "used-eicher-10-59", file: "eicher-1059.webp", ph: null,
    desc: "Light, easy-to-drive truck for local goods, kirana, vegetables and market loads. Low price to buy, low cost to run, and every mechanic knows it.",
    quick: [["~6 T", "GVW class"], ["Diesel", "Fuel"], ["Local", "Best for"]] },
  { cat: "eicher", name: "Eicher 11.10", page: "used-eicher-11-10", file: "eicher-1110.webp", ph: "assets/hero/eicher-1110-wide.webp", badge: "Popular",
    desc: "Bigger body and a strong engine for heavier loads and longer routes. A proven earner for transporters moving goods between cities.",
    quick: [["~11 T", "GVW class"], ["Diesel", "Fuel"], ["Intercity", "Best for"]] },
  { cat: "tata", name: "Tata 407", page: "used-tata-407", file: "tata-407.webp", ph: null, badge: "Top Seller",
    desc: "India's favourite small truck. Tough, simple and cheap to maintain, perfect for local delivery, shifting and daily market runs.",
    quick: [["~4.5 T", "GVW class"], ["Diesel", "Fuel"], ["Local", "Best for"]] },
  { cat: "tata", name: "Tata LPT 709", page: "used-tata-lpt-709", file: "tata-lpt-709.webp", ph: null,
    desc: "Reliable medium truck for regular goods transport. Good load space, strong chassis and easy servicing at any Tata workshop.",
    quick: [["~7.5 T", "GVW class"], ["Diesel", "Fuel"], ["Regional", "Best for"]] },
  { cat: "more", name: "Eicher Pro 2059XP", file: "pro-2059xp.webp", ph: unsplash("1687226675098-82bfca59e5ba"),
    desc: "Newer-generation light truck for FMCG, e-commerce and agri loads, with great mileage. Available on request.",
    quick: [["~5.9 T", "GVW class"], ["Diesel", "Fuel"], ["Distribution", "Best for"]] },
  { cat: "more", name: "Eicher Pro 3015", file: "pro-3015.jpg", ph: "assets/photos/eicher-orange.webp",
    desc: "Medium truck with a comfortable cabin for long-distance runs and higher payloads. Available on request.",
    quick: [["~15 T", "GVW class"], ["Diesel", "Fuel"], ["Intercity", "Best for"]] },
];

// Main trucks shown first on the home page
const FEATURED = ["Eicher 10.75", "Eicher 10.59", "Eicher 11.10", "Tata 407", "Tata LPT 709"];

// Renders the truck photo: your own photo if listed in MY_PHOTOS, else the set photo,
// else a branded card with the model name (never a photo of the wrong truck).
const eImg = (file, ph, alt, extra = "") => {
  const src = MY_PHOTOS.includes(file) ? BASE + "assets/eicher/" + file : (ph && !/^https?:/.test(ph) ? BASE + ph : ph);
  if (src) return `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;
  const tata = /^tata/i.test(alt);
  const model = alt.replace(/^(Eicher|Tata)\s*/i, "");
  return `<div class="ph-card ${tata ? "ph-tata" : "ph-eicher"}" role="img" aria-label="${alt}">
    <svg class="i"><use href="#i-truck"/></svg>
    <small>${tata ? "TATA" : "EICHER"}</small>
    <b>${model || alt}</b>
    <span>Pre-owned · Photos on WhatsApp</span>
  </div>`;
};
