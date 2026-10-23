// ===== Eicher models used by the home page and products page =====
// Edit this file to change models, text and photos.

// YOUR OWN PHOTOS: copy them into assets/eicher/ using the file names below (see assets/eicher/README.txt),
// then add each file name to this list, e.g. ["pro-2049.jpg", "cat-hd.jpg"]. Listed photos replace the free placeholders.
const MY_PHOTOS = [];

// Free placeholder photos (Unsplash), sharpened and compressed for fast loading on phones
const unsplash = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80&sharp=15`;
const PHOTO = {
  eicherPro: "1687226675098-82bfca59e5ba",   // Eicher Pro truck at sunset
  eicherSea: "1626446644149-92e5039b74f0",   // Eicher goods carrier on coastal road
  eicherRed: "1768227159705-d9ed534a4e81",   // Eicher truck front
  eicherLoaded: "1512715707335-328a1fde430e",
  ghat: "1791216996440-19b88cecf702",
  ghatPass: "1791216996390-ca4c31ebf111",
  mist: "1791216514251-34317eca2e78",
  fog: "1791217096135-99580611c66c",
  tunnel: "1791217265786-f82d39b220fa",
  fogConvoy: "1698705223931-5a8e3a8b29bc",
  trailer: "1709735133497-bbead76953a9",
  dumpOrange: "1686945127170-ae15deda7bcc",
  tipping: "1760045788252-d8d386ea1d12",
  small: "1627019866926-b6030ff785fe",
  bus: "1544620347-c4fd4a3d5957",
  busDusk: "1688412936445-48da22e2bf91",
  schoolBus: "1529530385195-5f7be6bb3d12",
};
const PH = Object.fromEntries(Object.entries(PHOTO).map(([k, id]) => [k, unsplash(id)]));

const CATEGORIES = [
  { id: "small", name: "Small Trucks", sub: "Last-mile & city delivery", file: "cat-small.jpg", ph: PH.small },
  { id: "lmd", name: "Light & Medium Duty", sub: "Pro 2000 & 3000 series", file: "cat-lmd.jpg", ph: PH.eicherPro },
  { id: "hd", name: "Heavy Duty Trucks", sub: "Pro 6000 & 8000 series", file: "cat-hd.jpg", ph: PH.ghat },
  { id: "tipper", name: "Tippers", sub: "Mining & construction", file: "cat-tipper.jpg", ph: PH.dumpOrange },
  { id: "bus", name: "Buses", sub: "Staff, school & travel", file: "cat-bus.jpg", ph: PH.bus },
];

// Eicher models we offer. GVW values are indicative – confirm with the latest Eicher spec sheets.
const PRODUCTS = [
  { cat: "small", name: "Eicher Pro X", file: "pro-x.jpg", ph: PH.small,
    desc: "Smart small truck for city and last-mile delivery. Low running cost, easy to drive and park.",
    quick: [["~2 T", "GVW class"], ["EV / Diesel", "Fuel"], ["City", "Best for"]] },
  { cat: "lmd", name: "Eicher Pro 2049", file: "pro-2049.jpg", ph: PH.eicherRed,
    desc: "Compact, fuel-efficient truck for local goods and market loads. A smart first truck for a growing business.",
    quick: [["~4.9 T", "GVW class"], ["Diesel", "Fuel"], ["Local", "Best for"]] },
  { cat: "lmd", name: "Eicher Pro 2059XP", file: "pro-2059xp.jpg", ph: PH.eicherPro, badge: "Popular",
    desc: "Powerful light-duty truck for FMCG, e-commerce and agri loads, with excellent mileage and strong resale value.",
    quick: [["~5.9 T", "GVW class"], ["Diesel", "Fuel"], ["Distribution", "Best for"]] },
  { cat: "lmd", name: "Eicher Pro 2109 CNG", file: "pro-2109-cng.jpg", ph: PH.eicherSea, badge: "CNG",
    desc: "CNG truck for lower fuel cost on city and regional routes. Clean, quiet and economical.",
    quick: [["~10 T", "GVW class"], ["CNG", "Fuel"], ["Regional", "Best for"]] },
  { cat: "lmd", name: "Eicher Pro 2110XP", file: "pro-2110xp.jpg", ph: PH.eicherLoaded,
    desc: "Medium-duty truck for parcels, white goods and market loads, built for long working hours.",
    quick: [["~11 T", "GVW class"], ["Diesel", "Fuel"], ["Regional", "Best for"]] },
  { cat: "lmd", name: "Eicher Pro 2114XP", file: "pro-2114xp.jpg", ph: PH.mist,
    desc: "Long-deck medium truck for high-volume cargo between cities.",
    quick: [["~14 T", "GVW class"], ["Diesel", "Fuel"], ["Intercity", "Best for"]] },
  { cat: "lmd", name: "Eicher Pro 3015", file: "pro-3015.jpg", ph: PH.fog,
    desc: "Medium truck with a comfortable cabin for long-distance runs and higher payloads.",
    quick: [["~15 T", "GVW class"], ["Diesel", "Fuel"], ["Intercity", "Best for"]] },
  { cat: "hd", name: "Eicher Pro 3019", file: "pro-3019.jpg", ph: PH.ghat, badge: "Popular",
    desc: "A proven workhorse for regional haulage and container work, with great uptime and earning power.",
    quick: [["~18.5 T", "GVW class"], ["Diesel", "Fuel"], ["Haulage", "Best for"]] },
  { cat: "hd", name: "Eicher Pro 6028", file: "pro-6028.jpg", ph: PH.ghatPass,
    desc: "Multi-axle heavy-duty truck for cement, steel and FMCG haulage.",
    quick: [["~28 T", "GVW class"], ["Diesel", "Fuel"], ["Haulage", "Best for"]] },
  { cat: "hd", name: "Eicher Pro 6042", file: "pro-6042.jpg", ph: PH.tunnel,
    desc: "High-capacity truck for long-haul bulk cargo with low cost per kilometre.",
    quick: [["~42 T", "GVW class"], ["Diesel", "Fuel"], ["Long haul", "Best for"]] },
  { cat: "hd", name: "Eicher Pro 6048", file: "pro-6048.jpg", ph: PH.fogConvoy,
    desc: "Heavy-duty truck for maximum payload on national highways.",
    quick: [["~48 T", "GVW class"], ["Diesel", "Fuel"], ["Long haul", "Best for"]] },
  { cat: "hd", name: "Eicher Pro 6055 Tractor", file: "pro-6055.jpg", ph: PH.trailer,
    desc: "Tractor head for container, ODC and heavy bulk movement.",
    quick: [["~55 T", "GCW class"], ["Diesel", "Fuel"], ["Trailer", "Best for"]] },
  { cat: "tipper", name: "Eicher Pro 8035XM", file: "pro-8035xm.jpg", ph: PH.dumpOrange,
    desc: "Tough tipper for construction and mining, built for heavy loads on rough sites.",
    quick: [["~35 T", "GVW class"], ["Diesel", "Fuel"], ["Mining", "Best for"]] },
  { cat: "tipper", name: "Eicher Pro 6028 Tipper", file: "pro-6028-tipper.jpg", ph: PH.tipping,
    desc: "Tipper for sand, aggregate and construction material, strong and dependable.",
    quick: [["~28 T", "GVW class"], ["Diesel", "Fuel"], ["Construction", "Best for"]] },
  { cat: "bus", name: "Eicher Skyline Pro", file: "skyline-pro.jpg", ph: PH.bus, badge: "Popular",
    desc: "Staff and school bus with a comfortable ride and low operating cost.",
    quick: [["20–50", "Seats"], ["Diesel / CNG", "Fuel"], ["Staff / School", "Best for"]] },
  { cat: "bus", name: "Eicher Starline", file: "starline.jpg", ph: PH.schoolBus,
    desc: "Purpose-built school and staff bus with safety features as standard.",
    quick: [["Diesel", "Fuel"], ["Safety", "Focus"], ["School", "Best for"]] },
  { cat: "bus", name: "Eicher Skyline (Intercity)", file: "skyline-intercity.jpg", ph: PH.busDusk,
    desc: "Comfortable bus for tours, travel and intercity routes. Ask us for seating options.",
    quick: [["30–45", "Seats"], ["Diesel", "Fuel"], ["Travel", "Best for"]] },
];

// Renders an <img>: your own photo if listed in MY_PHOTOS, otherwise the free placeholder
const eImg = (file, ph, alt, extra = "") =>
  `<img src="${MY_PHOTOS.includes(file) ? "assets/eicher/" + file : ph}" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;
