// ===== Products page: Eicher catalog grouped by category (data comes from data.js) =====
const catalog = document.getElementById("catalog");
const tabsEl = document.getElementById("filterTabs");

tabsEl.innerHTML = `<button class="tab active" data-cat="all">All Trucks</button>` +
  CATEGORIES.map(c => `<button class="tab" data-cat="${c.id}">${c.name}</button>`).join("");

catalog.innerHTML = CATEGORIES.map(c => {
  const items = PRODUCTS.filter(p => p.cat === c.id);
  return `<h2 class="cat-title" data-cat="${c.id}">${c.name}</h2>` + items.map(p => `
    <article class="p-card" data-cat="${p.cat}">
      <div class="p-img">${eImg(p.file, p.ph, p.name)}${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <div class="p-body">
        <span class="tag">Pre-owned · ${c.name}</span>
        <h3>${p.page ? `<a href="${BASE}${p.page}">${p.name}</a>` : p.name}</h3>
        <p>${p.desc}</p>
        <div class="spec-row">${p.quick.map(([v, k]) => `<div><b>${v}</b><span>${k}</span></div>`).join("")}</div>
        <div class="p-actions">
          <a href="https://wa.me/917801933232?text=${encodeURIComponent("Hi, do you have a used " + p.name + " for sale? Please share year, km, photos and price.")}" class="btn btn-red"><svg class="i"><use href="#i-chat"/></svg>Check Availability</a>
          <a href="tel:+917801933232" class="btn btn-line" aria-label="Call about ${p.name}"><svg class="i"><use href="#i-phone"/></svg>Call</a>
        </div>
      </div>
    </article>`).join("");
}).join("");

// Category filter (also reads ?type=eicher / ?type=tata from the link)
const tabs = [...tabsEl.children];
function filter(cat) {
  if (!tabs.some(t => t.dataset.cat === cat)) cat = "all";
  tabs.forEach(t => t.classList.toggle("active", t.dataset.cat === cat));
  catalog.querySelectorAll("[data-cat]").forEach(el => el.classList.toggle("hide", cat !== "all" && el.dataset.cat !== cat));
}
tabs.forEach(t => t.addEventListener("click", () => filter(t.dataset.cat)));
// Links like /trucks/?type=tata open on that tab; the address is then tidied back to /trucks/
const startCat = new URLSearchParams(location.search).get("type") || location.hash.slice(1);
filter(startCat);
if (location.search || location.hash) history.replaceState(null, "", location.pathname);
