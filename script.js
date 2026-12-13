// ===== Zam Zam Auto Consult - site scripts =====
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

// ---------- Content built from data.js ----------
const findProduct = name => PRODUCTS.find(p => p.name === name);
const specRow = quick => `<div class="spec-row">${quick.map(([v, k]) => `<div><b>${v}</b><span>${k}</span></div>`).join("")}</div>`;

const mega = $("#megaMenu");
if (mega) mega.innerHTML = CATEGORIES.map(c =>
  `<a href="${BASE}trucks?type=${c.id}" class="mega-card">${eImg(c.file, c.ph, c.name)}<span>${c.name}</span></a>`).join("");

const catGrid = $("#catGrid");
if (catGrid) catGrid.innerHTML = CATEGORIES.map(c => `
  <a href="${BASE}trucks?type=${c.id}" class="cat">
    <div class="cat-img">${eImg(c.file, c.ph, c.name)}</div>
    <div class="cat-info"><div><h3>${c.name}</h3><small>${c.sub}</small></div><span class="cat-arrow"><svg class="i"><use href="#i-right"/></svg></span></div>
  </a>`).join("");

const featTabsEl = $("#featTabs"), featWrap = $("#featWrap");
if (featTabsEl) {
  const items = FEATURED.map(findProduct).filter(Boolean);
  featTabsEl.innerHTML = items.map((p, i) => `<button class="tab${i ? "" : " active"}" data-feat="${i}">${p.name}</button>`).join("");
  featWrap.innerHTML = items.map((p, i) => `
    <div class="feat${i ? "" : " active"}">
      <div class="feat-img">${eImg(p.file, p.ph, p.name)}</div>
      <div class="feat-body">
        <span class="tag">Pre-owned · ${CATEGORIES.find(c => c.id === p.cat).name}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        ${specRow(p.quick)}
        <div class="feat-btns"><a href="#contact" class="btn btn-red" data-model="${p.name}">Check Availability</a><a href="${p.page ? BASE + p.page : BASE + "trucks?type=" + p.cat}" class="btn btn-line">${p.page ? "Full Details" : "More " + CATEGORIES.find(c => c.id === p.cat).name}</a></div>
      </div>
    </div>`).join("");
}

const footerCats = $(".footer-cats");
if (footerCats) footerCats.insertAdjacentHTML("beforeend", CATEGORIES.map(c => `<a href="${BASE}trucks?type=${c.id}">${c.name}</a>`).join(""));

const modelSelect = $("#f-model");
if (modelSelect) modelSelect.insertAdjacentHTML("beforeend",
  CATEGORIES.map(c => `<optgroup label="${c.name}">${PRODUCTS.filter(p => p.cat === c.id).map(p => `<option>${p.name}</option>`).join("")}</optgroup>`).join("") +
  `<option>Other model</option><option>Not sure, please suggest</option>`);
// "Get Best Price" buttons pre-fill the enquiry form
const intentSelect = $("#f-intent");
document.addEventListener("click", e => {
  const m = e.target.closest("[data-model]");
  if (m && modelSelect) {
    modelSelect.value = m.dataset.model;
    if (intentSelect) intentSelect.value = "Price & availability";
  }
  const s = e.target.closest("[data-intent]");
  if (s && intentSelect) intentSelect.value = s.dataset.intent;
});

// ---------- Clean addresses: scroll to sections without "#section" in the address bar ----------
const scrollToId = (id, smooth = true) => {
  const el = id && document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  // images loading during the scroll can move the section; land exactly on it afterwards
  // (skipped if the visitor starts scrolling by hand)
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  let userMoved = false;
  const stop = () => (userMoved = true);
  ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, stop, { once: true, passive: true }));
  [700, 1400].forEach(t => setTimeout(() => {
    if (!userMoved && Math.abs(el.getBoundingClientRect().top - pad) > 30) el.scrollIntoView({ behavior: "auto", block: "start" });
  }, t));
  return true;
};
const cleanPath = p => p.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/(.)\/$/, "$1");
const samePage = url => url.origin === location.origin && cleanPath(url.pathname) === cleanPath(location.pathname);
// Never show "index.html" or ".html" in the address bar
if (/\.html$/.test(location.pathname)) history.replaceState(null, "", cleanPath(location.pathname) + location.search + location.hash);
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const url = new URL(a.getAttribute("href"), location.href);
  if (!url.hash || !samePage(url)) return;
  if (scrollToId(decodeURIComponent(url.hash.slice(1)))) e.preventDefault();
});
// Arrived with a #section (e.g. from another page): jump there, then tidy the address
if (location.hash && !location.hash.startsWith("#i-")) {
  const id = decodeURIComponent(location.hash.slice(1));
  window.addEventListener("load", () => setTimeout(() => {
    scrollToId(id, false);
    history.replaceState(null, "", location.pathname + location.search);
  }, 60));
}

// ---------- Header ----------
const header = $("#header");
// Header height feeds the full-screen mobile hero (height = screen - header)
const setHdr = () => document.documentElement.style.setProperty("--hdr", header.offsetHeight + "px");
setHdr();
window.addEventListener("resize", setHdr);
const toTop = $("#toTop");
function onScroll() {
  header.classList.toggle("solid", window.scrollY > 40);
  toTop && toTop.classList.toggle("show", window.scrollY > 700);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Mobile menu
const nav = $("#nav");
const toggle = $("#menuToggle");
const backdrop = $("#navBackdrop");
const setMenu = open => {
  nav.classList.toggle("open", open);
  toggle.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
backdrop && backdrop.addEventListener("click", () => setMenu(false));
$("#navClose") && $("#navClose").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
nav.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a) return;
  const li = a.parentElement;
  if (window.innerWidth <= 900 && li.classList.contains("has-mega")) {
    e.preventDefault();
    li.classList.toggle("open");
    return;
  }
  setMenu(false);
});

// ---------- Hero: images cross-fade automatically (no controls), or video if assets/videos/hero.mp4 exists ----------
const slides = $$(".hero-slide");
if (slides.length) {
  let current = 0;
  const hero = $("#hero");
  // On phones the banner takes the exact shape of the poster on show, so there are no empty bands
  const fitHero = () => {
    const img = slides[current].querySelector("img");
    if (window.innerWidth <= 768 && img && img.naturalWidth) {
      hero.style.setProperty("height", hero.clientWidth * img.naturalHeight / img.naturalWidth + "px", "important");
    } else {
      hero.style.removeProperty("height");
    }
  };
  $$("img", hero).forEach(img => img.complete ? fitHero() : img.addEventListener("load", fitHero));
  window.addEventListener("resize", fitHero);
  fitHero();
  const timer = setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
    fitHero();
  }, 5000);

  const video = $("#heroVideo");
  if (video) video.addEventListener("loadeddata", () => {
    hero.classList.add("has-video");
    clearInterval(timer);
    video.play().catch(() => {});
  });
  if (video) video.querySelector("source").addEventListener("error", () => video.remove());
}

// ---------- Featured model tabs ----------
$$("#featTabs .tab").forEach(tab =>
  tab.addEventListener("click", () => {
    $$("#featTabs .tab").forEach(t => t.classList.toggle("active", t === tab));
    $$(".feat").forEach((f, i) => f.classList.toggle("active", i === +tab.dataset.feat));
  })
);

// ---------- EMI calculator ----------
const emiInputs = ["price", "down", "rate", "tenure"].map(id => $("#" + id));
if (emiInputs[0]) {
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const calc = () => {
    const [price, down, rate, tenure] = emiInputs.map(i => +i.value);
    emiInputs.forEach(i => i.style.setProperty("--p", ((i.value - i.min) / (i.max - i.min)) * 100 + "%"));
    const loan = price * (1 - down / 100);
    const r = rate / 12 / 100;
    const emi = (loan * r * Math.pow(1 + r, tenure)) / (Math.pow(1 + r, tenure) - 1);
    $("#oPrice").textContent = inr(price);
    $("#oDown").textContent = down + "%";
    $("#oRate").textContent = rate + "%";
    $("#oTenure").textContent = tenure + " months";
    $("#emiVal").textContent = inr(emi);
    $("#loanVal").textContent = inr(loan);
    $("#intVal").textContent = inr(emi * tenure - loan);
  };
  emiInputs.forEach(i => i.addEventListener("input", calc));
  calc();
}

// ---------- Testimonials slider ----------
const track = $(".t-track");
if (track) {
  let pos = 0;
  const perView = () => (window.innerWidth <= 640 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
  const move = d => {
    const max = track.children.length - perView();
    pos = pos + d > max ? 0 : Math.max(0, pos + d);
    track.style.transform = `translateX(-${pos * (track.children[0].offsetWidth + 24)}px)`;
  };
  $("#tPrev").addEventListener("click", () => move(-1));
  $("#tNext").addEventListener("click", () => move(1));
  window.addEventListener("resize", () => move(0));
}

// ---------- Animated counters ----------
const counters = $$("[data-count]");
function runCounters() {
  counters.forEach(el => {
    if (el.dataset.done || el.getBoundingClientRect().top > window.innerHeight * 0.9) return;
    el.dataset.done = "1";
    const target = +el.dataset.count, start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / 1800, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
window.addEventListener("scroll", runCounters, { passive: true });
runCounters();

// ---------- Reveal on scroll ----------
// Elements with data-anim="up|left|right|zoom|pop" animate in; data-delay staggers them (ms).
const revealEls = $$("[data-anim], .cat, .service, .news, .p-card");
revealEls.forEach(el => {
  el.classList.add("reveal", "anim-" + (el.dataset.anim || "up"));
  if (el.dataset.delay) el.style.transitionDelay = el.dataset.delay + "ms";
});
function reveal() {
  revealEls.forEach(el => {
    if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("in");
  });
}
window.addEventListener("scroll", reveal, { passive: true });
window.addEventListener("resize", reveal);
reveal();

// ---------- Best price quote form (3 steps) ----------
const WA_NUMBER = "917801933232"; // your WhatsApp number with country code, no +
const valForm = $("#valForm");
if (valForm) {
  const steps = $$(".val-step", valForm);
  const stepLabels = $$(".val-steps li", valForm);
  const next = $("#valNext"), back = $("#valBack"), err = $("#valErr"), bar = $("#valBar");
  const km = $("#v-km"), kmOut = $("#v-km-out");
  let step = 0;

  // fill model list
  $("#v-model").insertAdjacentHTML("beforeend",
    PRODUCTS.map(p => `<option>${p.name}</option>`).join("") + `<option>Not sure – please suggest</option>`);

  // chip groups behave like radio buttons
  $$(".chips", valForm).forEach(g => g.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", g).forEach(x => x.classList.toggle("on", x === b));
    g.dataset.value = b.textContent;
  }));
  const setKm = () => {
    kmOut.textContent = "₹" + (+km.value).toLocaleString("en-IN") + (km.value == km.max ? "+" : "");
    km.style.setProperty("--p", ((km.value - km.min) / (km.max - km.min)) * 100 + "%");
  };
  km.addEventListener("input", setKm);
  setKm();

  const show = i => {
    step = i;
    steps.forEach((s, k) => s.classList.toggle("active", k === i));
    stepLabels.forEach((l, k) => l.classList.toggle("on", k <= i));
    bar.style.width = ((i + 1) / steps.length) * 100 + "%";
    back.hidden = i === 0;
    next.textContent = i === steps.length - 1 ? "Get My Best Price" : "Next";
    err.textContent = "";
  };
  const valid = () => {
    if (step === 0 && !$("#v-model").value) return "Please choose an Eicher model (or ‘Not sure’).";
    if (step === 2) {
      if (!$("#v-name").value.trim()) return "Please enter your name.";
      if (!/^[0-9+ ]{10,14}$/.test($("#v-phone").value.trim())) return "Please enter a valid 10-digit mobile number.";
    }
    return "";
  };
  next.addEventListener("click", () => {
    const msg = valid();
    if (msg) { err.textContent = msg; valForm.classList.remove("shake"); void valForm.offsetWidth; valForm.classList.add("shake"); return; }
    if (step < steps.length - 1) return show(step + 1);
    // finished: build a WhatsApp message with all details
    const chip = n => ($(`.chips[data-name="${n}"]`, valForm).dataset.value || "-");
    const text = [
      "Hi Zam Zam Auto Consult, please share your best price.",
      `Model: ${$("#v-model").value}`, `Body: ${chip("body")}`,
      `Budget: ${kmOut.textContent}`, `Use: ${chip("use")}`, `Finance: ${chip("finance")}`,
      `Name: ${$("#v-name").value.trim()}`, `Mobile: ${$("#v-phone").value.trim()}`, `City: ${$("#v-city").value.trim() || "-"}`,
    ].join("\n");
    $("#valWa").href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    steps.forEach(s => s.classList.remove("active"));
    $(".val-head", valForm).hidden = true;
    $(".val-nav", valForm).hidden = true;
    $("#valDone").hidden = false;
  });
  back.addEventListener("click", () => show(Math.max(0, step - 1)));
  show(0);
}

// ---------- FAQ: one answer open at a time ----------
$$(".faq-item").forEach(d => d.addEventListener("toggle", () => {
  if (d.open) $$(".faq-item").forEach(o => { if (o !== d) o.open = false; });
}));

// ---------- Requirement form: sends every detail to Imran Vahora on WhatsApp ----------
const contactForm = $("#contactForm");
contactForm && contactForm.addEventListener("submit", e => {
  e.preventDefault();
  const f = contactForm.elements;
  const val = n => (f[n] && f[n].value.trim()) || "-";
  const text = [
    "Hi Imran Vahora, I am looking for a used truck.",
    "",
    `Name: ${val("name")}`,
    `Mobile: ${val("phone")}`,
    `I need: ${val("intent")}`,
    `Truck: ${val("model") === "-" ? "Not decided yet" : val("model")}`,
    `Details: ${val("message")}`,
    "",
    "(Sent from the Zam Zam Auto Consult website)",
  ].join("\n");
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  // new tab on computers; on phones this opens the WhatsApp app
  const win = window.open(url, "_blank");
  if (win) win.opener = null; else location.href = url;
  $("#formMsg").innerHTML = `Opening WhatsApp with your details. If it did not open, <a href="${url}" target="_blank" rel="noopener">tap here to send</a>.`;
});
const newsForm = $("#newsForm");
newsForm && newsForm.addEventListener("submit", e => {
  e.preventDefault();
  newsForm.outerHTML = "<p class=\"nl-done\">✓ Thanks! We will tell you when a good used Eicher comes in.</p>";
});

$$(".year").forEach(y => (y.textContent = new Date().getFullYear()));
