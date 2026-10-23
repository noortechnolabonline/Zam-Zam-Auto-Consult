// ===== Products page: Eicher catalog grouped by category (data comes from data.js) =====
const catalog = document.getElementById("catalog");
const tabsEl = document.getElementById("filterTabs");

tabsEl.innerHTML = `<button class="tab active" data-cat="all">All Eicher Models</button>` +
  CATEGORIES.map(c => `<button class="tab" data-cat="${c.id}">${c.name}</button>`).join("");

catalog.innerHTML = CATEGORIES.map(c => {
  const items = PRODUCTS.filter(p => p.cat === c.id);
  return `<h2 class="cat-title" data-cat="${c.id}">${c.name}</h2>` + items.map(p => `
    <article class="p-card" data-cat="${p.cat}">
      <div class="p-img">${eImg(p.file, p.ph, p.name)}${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <div class="p-body">
        <span class="tag">${c.name}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="spec-row">${p.quick.map(([v, k]) => `<div><b>${v}</b><span>${k}</span></div>`).join("")}</div>
        <div class="p-actions">
          <a href="https://wa.me/917801933232?text=${encodeURIComponent("Hi, please share the best price for " + p.name)}" class="btn btn-line">WhatsApp</a>
          <a href="index.html#contact" class="btn btn-red">Get Best Price</a>
        </div>
      </div>
    </article>`).join("");
}).join("");

// Category filter (also reads #lmd, #hd, #bus ... from the URL)
const tabs = [...tabsEl.children];
function filter(cat) {
  if (!tabs.some(t => t.dataset.cat === cat)) cat = "all";
  tabs.forEach(t => t.classList.toggle("active", t.dataset.cat === cat));
  catalog.querySelectorAll("[data-cat]").forEach(el => el.classList.toggle("hide", cat !== "all" && el.dataset.cat !== cat));
}
tabs.forEach(t => t.addEventListener("click", () => {
  history.replaceState(null, "", t.dataset.cat === "all" ? "products.html" : "#" + t.dataset.cat);
  filter(t.dataset.cat);
}));
window.addEventListener("hashchange", () => filter(location.hash.slice(1)));
filter(location.hash.slice(1));
