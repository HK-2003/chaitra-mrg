/* =========================================================
   Wedding invitation — app controller
   ========================================================= */
const BASE = window.WEDDING;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ---------------- language (English / Kannada) ---------------- */
// Kannada content overrides the English config item by item; anything missing falls back to English.
const merge = (base, over) => {
  if (over == null) return base;
  if (Array.isArray(base)) return base.map((b, i) => merge(b, Array.isArray(over) ? over[i] : undefined));
  if (base && typeof base === "object") {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
    return out;
  }
  return over;
};
const CONTENT = { en: BASE, kn: merge(BASE, BASE.kn) };
const UI = {
  en: {
    together: "Join us in celebrating", weds: "weds",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds", scroll: "Scroll",
    shubh: "॥ Shri Kuladevata Prasanna ॥", unroll: "Scroll to unroll",
    brideGroom: "The Bride & The Groom", coupleTitle: "Two hearts, <em>one promise</em>", bride: "The Bride", groom: "The Groom",
    journey: "Our Journey", storyTitle: "Written in <em>the stars</em>",
    festivities: "Wedding Festivities", eventsTitle: "The <em>ceremonies</em>", allDays: "All days",
    directions: "Directions", gcal: "Google Calendar", ics: "Apple / Outlook", dress: "Dress code",
    venueEyebrow: "The Muhurtham Venue", getDirections: "Get directions", saveDate: "Save the date", showMap: "Show map", loadsMaps: "Loads Google Maps",
    loveBlessings: "Can't wait to celebrate with you", finaleLine: "Your presence, laughter, and love<br />mean the world to us.", share: "Share invitation",
    shubhamastu: "॥ शुभमस्तु ॥",
    justMarried: "Just married", thanks: "Thank you for celebrating with us",
    copied: "Invitation link copied", shareFail: "Couldn't share — copy the link from the address bar",
    openInvitation: "Open Invitation", bestSound: "Best experienced with sound on",
    title: "Wedding Invitation", switchTo: "ಕನ್ನಡ", switchLabel: "ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ — View in Kannada",
  },
  kn: {
    together: "ನಮ್ಮ ಸಂಭ್ರಮದಲ್ಲಿ ಭಾಗಿಯಾಗಿ", weds: "ಮತ್ತು",
    days: "ದಿನ", hours: "ಗಂಟೆ", minutes: "ನಿಮಿಷ", seconds: "ಸೆಕೆಂಡು", scroll: "ಮುಂದೆ",
    shubh: "॥ ಶ್ರೀ ಕುಲದೇವತಾ ಪ್ರಸನ್ನ ॥", unroll: "ಸುರುಳಿ ಬಿಚ್ಚಲು ಕೆಳಗೆ ಸರಿಸಿ",
    brideGroom: "ವಧು ಮತ್ತು ವರ", coupleTitle: "ಎರಡು ಹೃದಯ, <em>ಒಂದೇ ವಚನ</em>", bride: "ವಧು", groom: "ವರ",
    journey: "ನಮ್ಮ ಪಯಣ", storyTitle: "ವಿಧಿ <em>ಬರೆದ ಕಥೆ</em>",
    festivities: "ವಿವಾಹ ಮಹೋತ್ಸವ", eventsTitle: "ಶುಭ <em>ಕಾರ್ಯಕ್ರಮಗಳು</em>", allDays: "ಎಲ್ಲಾ ದಿನಗಳು",
    directions: "ದಾರಿ", gcal: "ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್", ics: "Apple / Outlook", dress: "ಉಡುಗೆ",
    venueEyebrow: "ಮುಹೂರ್ತದ ಸ್ಥಳ", getDirections: "ದಾರಿ ತೋರಿಸಿ", saveDate: "ದಿನಾಂಕ ಉಳಿಸಿ", showMap: "ನಕ್ಷೆ ತೋರಿಸಿ", loadsMaps: "ಗೂಗಲ್ ನಕ್ಷೆ ತೆರೆಯುತ್ತದೆ",
    loveBlessings: "ನಿಮ್ಮೊಂದಿಗೆ ಸಂಭ್ರಮಿಸಲು ಕಾಯುತ್ತಿದ್ದೇವೆ", finaleLine: "ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ, ನಗು ಮತ್ತು ಪ್ರೀತಿಯೇ<br />ನಮಗೆ ಅತಿ ದೊಡ್ಡ ಸಂಭ್ರಮ.", share: "ಆಹ್ವಾನ ಹಂಚಿಕೊಳ್ಳಿ",
    shubhamastu: "॥ ಶುಭಮಸ್ತು ॥",
    justMarried: "ವಿವಾಹ ಸಂಪನ್ನ", thanks: "ನಮ್ಮೊಂದಿಗೆ ಸಂಭ್ರಮಿಸಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು",
    copied: "ಆಹ್ವಾನದ ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ", shareFail: "ಹಂಚಲು ಆಗಲಿಲ್ಲ — ವಿಳಾಸ ಪಟ್ಟಿಯಿಂದ ಲಿಂಕ್ ನಕಲಿಸಿ",
    openInvitation: "ಆಹ್ವಾನ ತೆರೆಯಿರಿ", bestSound: "ಸಂಗೀತದೊಂದಿಗೆ ಆನಂದಿಸಿ",
    title: "ವಿವಾಹ ಆಹ್ವಾನ", switchTo: "EN", switchLabel: "View in English",
  },
};
let LANG = "en";
let W = CONTENT.en;
const t = (k) => UI[LANG][k] ?? UI.en[k] ?? "";
const loc = () => (LANG === "kn" ? "kn-IN" : "en-IN");
const get = (path) => (path ? path.split(".").reduce((o, k) => (o == null ? o : o[k]), W) : undefined);
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const TZ = "Asia/Kolkata";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

gsap.registerPlugin(ScrollTrigger);

/* ---------------- content ---------------- */
const monogram = `${BASE.bride.name[0]}${BASE.groom.name[0] ? " · " + BASE.groom.name[0] : ""}`;
$$("[data-monogram]").forEach((el) => (el.textContent = monogram));

/* Hero names are animated as whole words: splitting into letters breaks the joined
   script lettering and Kannada conjuncts. */
function splitNames() {
  $$("[data-split]").forEach((el) => {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = `<span class="ch" aria-hidden="true">${esc(text)}</span>`;
  });
}

/* Write every piece of text in the current language (safe to call again on switch) */
function renderText() {
  document.documentElement.lang = LANG;
  document.title = `${W.bride.name} & ${W.groom.name} — ${t("title")}`;
  $$("[data-text]").forEach((el) => { if (el.dataset.text) el.textContent = get(el.dataset.text) ?? ""; });
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-when]").forEach((el) => (el.innerHTML = whenHTML(BASE.events[+el.dataset.when])));
  $$("[data-chip-iso]").forEach((el) => (el.textContent = fmt(el.dataset.chipIso, { weekday: "short", day: "numeric", month: "short" })));
  splitNames();
}

/* ---------------- Ganesha emblem ---------------- */
function ganeshaSVG() {
  let rays = "";
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const r1 = i % 3 === 0 ? 84 : 89, r2 = 96;
    rays += `<line class="g-thin" x1="${(100 + Math.cos(a) * r1).toFixed(1)}" y1="${(104 + Math.sin(a) * r1).toFixed(1)}" x2="${(100 + Math.cos(a) * r2).toFixed(1)}" y2="${(104 + Math.sin(a) * r2).toFixed(1)}"/>`;
  }
  const L = (d) => `<path class="g-line" pathLength="1" d="${d}"/>`;
  return `<svg viewBox="0 0 200 232" role="img" aria-label="Lord Ganesha">
    <circle class="g-thin" cx="100" cy="104" r="80" stroke-dasharray="1.5 4"/>
    ${rays}
    ${L("M76 64 C78 46 88 34 100 14 C112 34 122 46 124 64")}
    ${L("M80 52 Q100 44 120 52")}
    ${L("M86 40 Q100 33 114 40")}
    ${L("M72 64 Q100 56 128 64")}
    ${L("M74 71 Q100 63 126 71")}
    <circle class="g-fill" cx="100" cy="10" r="3"/>
    <circle class="g-tilak" cx="100" cy="48" r="3.4"/>
    ${L("M74 72 C52 58 30 66 30 88 C30 110 50 124 66 118 C72 115 76 110 78 104")}
    ${L("M70 82 C58 76 44 80 44 92 C44 104 56 110 66 106")}
    ${L("M126 72 C148 58 170 66 170 88 C170 110 150 124 134 118 C128 115 124 110 122 104")}
    ${L("M130 82 C142 76 156 80 156 92 C156 104 144 110 134 106")}
    ${L("M76 74 C72 88 74 100 82 110")}
    ${L("M124 74 C128 88 126 100 118 110")}
    <path class="g-tilak" d="M95 70 L100 82 L105 70 L102 70 L100 76 L98 70 Z"/>
    <circle class="g-tilak" cx="100" cy="85" r="2"/>
    ${L("M84 92 Q89 87 94 92 Q89 94 84 92")}
    ${L("M106 92 Q111 87 116 92 Q111 94 106 92")}
    ${L("M91 98 C87 122 83 146 91 164 C97 178 112 182 118 172 C122 165 116 158 110 162")}
    ${L("M109 98 C109 120 103 140 105 155 C106 163 110 167 112 166")}
    ${L("M95 118 Q101 121 106 118")}
    ${L("M93 132 Q99 135 104 132")}
    ${L("M93 146 Q99 149 104 146")}
    ${L("M84 108 C80 116 80 124 85 129")}
    ${L("M116 108 C119 112 120 116 118 119")}
    ${L("M100 224 C92 212 92 202 100 194 C108 202 108 212 100 224")}
    ${L("M97 224 C84 218 76 208 75 198 C87 200 95 210 97 224")}
    ${L("M103 224 C116 218 124 208 125 198 C113 200 105 210 103 224")}
    ${L("M62 226 L138 226")}
  </svg>`;
}
$$("[data-ganesha]").forEach((el) => {
  el.innerHTML = W.ganeshaImage ? `<img src="${esc(W.ganeshaImage)}" alt="Lord Ganesha" />` : ganeshaSVG();
});

/* ---------------- photos with graceful fallback ---------------- */
function placeholder(label, sub) {
  const d = document.createElement("div");
  d.className = "ph";
  d.innerHTML = `<div><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
  return d;
}
function setPhoto(img, src, label, sub, onFail, pos) {
  if (pos) img.style.objectPosition = pos;
  if (!src) { img.replaceWith(placeholder(label, sub)); onFail?.(); return; }
  img.addEventListener("error", () => { img.replaceWith(placeholder(label, sub)); onFail?.(); }, { once: true });
  img.decoding = "async";
  img.src = src;
}
$$("[data-photo]").forEach((img) => {
  const k = img.dataset.photo;
  if (k === "cover") setPhoto(img, W.coverPhoto, monogram.replace(" · ", "&"), "Shubh Vivah", null, W.coverPos);
  if (k === "bride") setPhoto(img, W.bride.photo, W.bride.name[0], W.bride.name);
  if (k === "groom") setPhoto(img, W.groom.photo, W.groom.name[0], W.groom.name);
  if (k === "family") {
    if (!W.family?.photo) return img.closest(".family")?.remove();
    setPhoto(img, W.family.photo, "Family", "", null, W.family.pos);
  }
});

/* ---------------- full-bleed photo backdrops ---------------- */
$$("[data-backdrop]").forEach((box) => {
  const b = get(box.dataset.backdrop);
  if (!b || !(b.wide || b.tall)) return box.closest(".interlude")?.remove();
  const pic = document.createElement("picture");
  if (b.tall && b.wide) pic.innerHTML = `<source media="(max-aspect-ratio: 1/1)" srcset="${esc(b.tall)}" />`;
  const img = document.createElement("img");
  img.alt = "";
  img.decoding = "async";
  img.loading = "lazy";
  img.src = b.wide || b.tall;
  const setPos = () => (img.style.objectPosition = (window.innerWidth / window.innerHeight <= 1 ? b.posTall : b.posWide) || "50% 30%");
  setPos();
  window.addEventListener("resize", setPos);
  img.addEventListener("error", () => box.closest(".interlude")?.remove(), { once: true });
  pic.appendChild(img);
  box.appendChild(pic);
});

/* ---------------- photo backgrounds behind content sections ---------------- */
$$("[data-bg]").forEach((sec) => {
  const b = (W.sectionBackgrounds || {})[sec.dataset.bg];
  if (!b || !(b.wide || b.tall)) return;
  const wrap = document.createElement("div");
  wrap.className = "section-bg";
  wrap.setAttribute("aria-hidden", "true");
  const pic = document.createElement("picture");
  if (b.wide && b.tall && b.wide !== b.tall) pic.innerHTML = `<source media="(max-aspect-ratio: 1/1)" srcset="${esc(b.tall)}" />`;
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  img.src = b.wide || b.tall;
  const setPos = () => (img.style.objectPosition = (window.innerWidth / window.innerHeight <= 1 ? b.posTall : b.posWide) || "50% 30%");
  setPos();
  window.addEventListener("resize", setPos);
  img.addEventListener("error", () => wrap.remove(), { once: true });
  pic.appendChild(img);
  wrap.appendChild(pic);
  const veil = document.createElement("div");
  veil.className = "section-bg__veil";
  veil.setAttribute("aria-hidden", "true");
  sec.prepend(wrap, veil);
});

/* ---------------- gallery + lightbox ---------------- */
const gallery = $("#gallery");
const shots = (W.gallery || []).map((g, i) => ({ ...g, ok: true, i }));
if (gallery) shots.forEach((g, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "moment" + (i % 6 === 0 || i % 6 === 4 ? " is-arch" : "");
  b.setAttribute("aria-label", `Open photo: ${g.caption || "photo " + (i + 1)}`);
  b.dataset.reveal = "";
  b.innerHTML = `<img alt="${esc(g.caption || "")}" loading="lazy" />`;
  setPhoto($("img", b), g.src, "", g.caption || "Photo", () => {
    g.ok = false;
    b.disabled = true;
    b.style.cursor = "default";
  }, g.pos);
  b.addEventListener("click", () => g.ok && openLightbox(i));
  gallery.appendChild(b);
});

const lb = $("#lightbox");
let lbIndex = 0, lbReturn = null;
function showLb(i) {
  const okShots = shots.filter((s) => s.ok);
  if (!okShots.length) return;
  let pos = okShots.findIndex((s) => s.i === i);
  if (pos < 0) pos = 0;
  const s = okShots[pos];
  lbIndex = s.i;
  $("img", lb).src = s.src;
  $("img", lb).alt = get(`gallery.${s.i}.caption`) || "";
  $("figcaption", lb).textContent = get(`gallery.${s.i}.caption`) || "";
}
function stepLb(d) {
  const okShots = shots.filter((s) => s.ok);
  const pos = okShots.findIndex((s) => s.i === lbIndex);
  const next = okShots[(pos + d + okShots.length) % okShots.length];
  if (next) showLb(next.i);
}
function openLightbox(i) {
  lbReturn = document.activeElement;
  showLb(i);
  lb.hidden = false;
  lenis?.stop();
  $(".lightbox__close", lb).focus();
  gsap.fromTo($("figure", lb), { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" });
}
function closeLightbox() {
  lb.hidden = true;
  lenis?.start();
  lbReturn?.focus();
}
$(".lightbox__close", lb).addEventListener("click", closeLightbox);
$(".lightbox__nav--prev", lb).addEventListener("click", () => stepLb(-1));
$(".lightbox__nav--next", lb).addEventListener("click", () => stepLb(1));
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
  if (e.key === "Tab") { // keep focus inside
    const f = $$("button", lb);
    const idx = f.indexOf(document.activeElement);
    e.preventDefault();
    f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  }
});

/* ---------------- events ---------------- */
const ICONS = {
  haldi: '<path d="M3 12h18a9 7 0 0 1-18 0z"/><path d="M7 12c0-2 2-3 5-3s5 1 5 3"/><path d="M12 9c-1.5-2.5 0-5.5 3-6 0 3-1 5-3 6z"/>',
  mehendi: '<path d="M8 21v-6.5L5.6 11a1.6 1.6 0 0 1 2.6-1.8L10 11V4.5a1.5 1.5 0 0 1 3 0V10V3.5a1.5 1.5 0 0 1 3 0V10V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7z"/><circle cx="14" cy="15" r="1.6"/><path d="M11 18.5h6"/>',
  sangeet: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  wedding: '<path d="M12 3c3 3.6 5 6.2 5 9.2a5 5 0 0 1-10 0c0-2 1-3.2 2.2-4.3.1 2 1 3.1 2.3 3.4-.9-3 .1-5.9.5-8.3z"/><path d="M4 20h16M6 17h12"/>',
  reception: '<path d="M7 3h4l-.5 5a2.5 2.5 0 0 1-3 0z"/><path d="M9 9v9M6.5 18h5"/><path d="M13 3h4l-.5 5a2.5 2.5 0 0 1-3 0z"/><path d="M15 9v9M12.5 18h5"/><path d="M19 4l2-1M19 7h2"/>',
};
const fmt = (iso, o, locale = loc()) => new Intl.DateTimeFormat(locale, { timeZone: TZ, ...o }).format(new Date(iso));
const dayKey = (iso) => fmt(iso, { year: "numeric", month: "2-digit", day: "2-digit" }, "en-IN");
const tFmt = (iso) => fmt(iso, { hour: "numeric", minute: "2-digit", hour12: true });
const whenHTML = (ev) => `
      <span class="tl__day">${fmt(ev.start, { weekday: "long" })}, ${fmt(ev.start, { day: "numeric", month: "short" })}</span>
      <span class="tl__time">${tFmt(ev.start)}${ev.end ? " – " + tFmt(ev.end) : ""} IST</span>`;
const gDate = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const coupleTitle = `${W.bride.name} & ${W.groom.name}`;

function gcalUrl(ev) {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${ev.name} · ${coupleTitle}`,
    dates: `${gDate(ev.start)}/${gDate(ev.end || ev.start)}`,
    location: `${ev.venue}, ${ev.address}`,
    details: `${ev.sub}. ${ev.dress ? "Dress code: " + ev.dress + "." : ""}`,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}
function downloadIcs(ev) {
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "BEGIN:VEVENT",
    `UID:${gDate(ev.start)}-${ev.name.replace(/\W/g, "")}@wedding`,
    `DTSTAMP:${gDate(new Date().toISOString())}`,
    `DTSTART:${gDate(ev.start)}`, `DTEND:${gDate(ev.end || ev.start)}`,
    `SUMMARY:${ev.name} · ${coupleTitle}`,
    `LOCATION:${(ev.venue + ", " + ev.address).replace(/,/g, "\\,")}`,
    `DESCRIPTION:${ev.sub}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${ev.name.replace(/\s+/g, "-")}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const dirUrl = (addr) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr)}`;

const events = BASE.events || []; // English copy: used for maps, calendar & .ics
const eventList = $("#eventList");
if (eventList) {
  eventList.innerHTML = events
    .map((ev, i) => `
    <li class="tl ${ev.highlight ? "is-main" : ""}" data-day="${dayKey(ev.start)}" data-tl>
      <div class="tl__when" data-when="${i}"></div>
      <span class="tl__node" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[ev.icon] || ICONS.wedding}</svg></span>
      <div class="tl__body">
        <span class="tl__sub" data-text="events.${i}.sub"></span>
        <h3 class="tl__name" data-text="events.${i}.name"></h3>
        <p class="tl__venue" data-text="events.${i}.venue"></p>
        <p class="tl__addr" data-text="events.${i}.address"></p>
        ${ev.dress ? `<span class="tl__dress"><span data-i18n="dress"></span> · <span data-text="events.${i}.dress"></span></span>` : ""}
        <div class="tl__actions">
          <a class="btn btn--ghost btn--sm" href="${dirUrl(ev.address)}" target="_blank" rel="noopener" data-i18n="directions"></a>
          <a class="btn btn--ghost btn--sm" href="${gcalUrl(ev)}" target="_blank" rel="noopener" data-i18n="gcal"></a>
          <button class="btn btn--ghost btn--sm" type="button" data-ics="${i}" data-i18n="ics"></button>
        </div>
      </div>
    </li>`)
    .join("");
  $$("[data-ics]").forEach((b) => b.addEventListener("click", () => downloadIcs(events[+b.dataset.ics])));
}

/* day filter tabs */
const days = [...new Map(events.map((e) => [dayKey(e.start), e.start])).entries()];
const tabs = $("#dayTabs");
if (tabs && days.length > 1) {
  tabs.innerHTML =
    `<button class="chip" role="tab" aria-selected="true" data-day="all" data-i18n="allDays"></button>` +
    days.map(([k, iso]) => `<button class="chip" role="tab" aria-selected="false" data-day="${k}" data-chip-iso="${iso}"></button>`).join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-day]");
    if (!b) return;
    $$("[role=tab]", tabs).forEach((t) => t.setAttribute("aria-selected", t === b ? "true" : "false"));
    $$("[data-tl]").forEach((li) => {
      const show = b.dataset.day === "all" || li.dataset.day === b.dataset.day;
      li.hidden = !show;
      if (show) gsap.fromTo(li, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: "transform" });
    });
    ScrollTrigger.refresh();
  });
} else tabs?.remove();

/* ---------------- venue ---------------- */
const main = events.find((e) => e.highlight) || events[0];
if (main) {
  const mi = events.indexOf(main);
  $("#venueName").dataset.text = `events.${mi}.venue`;
  if (main.address && main.address !== main.venue) {
    $("#venueAddr").dataset.text = `events.${mi}.address`;
  } else {
    $("#venueAddr").hidden = true;
  }
  $("#venueDir").href = main.mapUrl || dirUrl(main.address);
  $("#venueCal").addEventListener("click", () => window.open(gcalUrl(main), "_blank", "noopener"));
  const mapPh = $("#mapPh");
  if (mapPh) {
    const f = document.createElement("iframe");
    f.title = `Map of ${main.venue}`;
    f.loading = "lazy";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.src = main.mapEmbedUrl || `https://maps.google.com/maps?q=${encodeURIComponent(main.venue + ", " + main.address)}&z=15&output=embed`;
    mapPh.replaceWith(f);
  }
}

renderText();

/* ---------------- countdown ---------------- */
const target = new Date(W.date).getTime();
const cd = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
function tick() {
  let diff = Math.max(0, target - Date.now());
  if (diff === 0) {
    $(".countdown").innerHTML = `<div style="grid-column:1/-1"><b style="font-style:italic">${t("justMarried")}</b><small>${t("thanks")}</small></div>`;
    return clearInterval(cdTimer);
  }
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5); diff -= h * 36e5;
  const m = Math.floor(diff / 6e4); diff -= m * 6e4;
  const s = Math.floor(diff / 1e3);
  cd.d.textContent = String(d).padStart(2, "0");
  cd.h.textContent = String(h).padStart(2, "0");
  cd.m.textContent = String(m).padStart(2, "0");
  cd.s.textContent = String(s).padStart(2, "0");
}
const cdTimer = setInterval(tick, 1000);
tick();

/* =========================================================
   MUSIC — your song file, or a generated tanpura + bansuri raga
   ========================================================= */
const audio = $("#song");
if (W.music) audio.src = W.music;
const musicBtn = $("#musicBtn");

const synth = (() => {
  let ctx, master, timer, nextPluck = 0, nextPhrase = 0, pluckIdx = 0, degree = 4;
  const SA = 146.83; // D3 — a warm, common tanpura pitch
  const scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3]; // Mohanam (S R G P D) — bright & auspicious
  const noteFreq = (deg) => SA * 2 * scale[((deg % 5) + 5) % 5] * Math.pow(2, Math.floor(deg / 5));

  function impulse(sec, decay) {
    const len = ctx.sampleRate * sec, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }
  function unlock() {
    if (ctx) return ctx.resume();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    const verb = ctx.createConvolver();
    verb.buffer = impulse(3.5, 2.6);
    const wet = ctx.createGain(); wet.gain.value = 0.5;
    const dry = ctx.createGain(); dry.gain.value = 0.75;
    master.connect(dry).connect(ctx.destination);
    master.connect(verb).connect(wet).connect(ctx.destination);
    return ctx.resume();
  }
  function pluck(freq, t) {
    const g = ctx.createGain(), f = ctx.createBiquadFilter();
    f.type = "lowpass"; f.frequency.value = 2200; f.Q.value = 0.7;
    [0, 3].forEach((cents) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = freq;
      o.detune.value = cents;
      o.connect(f);
      o.start(t); o.stop(t + 4.2);
    });
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
    f.connect(g).connect(master);
  }
  function flute(freq, t, dur) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = "sine"; o2.type = "triangle";
    o.frequency.value = freq; o2.frequency.value = freq * 2;
    lfo.frequency.value = 5.2; lg.gain.value = freq * 0.006;
    lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
    const g2 = ctx.createGain(); g2.gain.value = 0.12;
    o.connect(g); o2.connect(g2).connect(g);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.14);
    g.gain.setValueAtTime(0.055, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.4);
    g.connect(master);
    [o, o2, lfo].forEach((n) => { n.start(t); n.stop(t + dur + 0.5); });
  }
  function bell(t) {
    [880, 2210, 3510].forEach((fr, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = fr;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.025 / (i + 1), t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.5 / (i + 1));
      o.connect(g).connect(master);
      o.start(t); o.stop(t + 4);
    });
  }
  function schedule() {
    const now = ctx.currentTime;
    const TAN = [SA * 1.5 / 2 * 2, SA * 2, SA * 2, SA]; // Pa, Sa', Sa', Sa
    while (nextPluck < now + 1) {
      pluck(TAN[pluckIdx % 4], nextPluck);
      pluckIdx++;
      nextPluck += 1.05;
    }
    while (nextPhrase < now + 1) {
      let t = nextPhrase;
      const len = 3 + Math.floor(Math.random() * 4);
      for (let i = 0; i < len; i++) {
        degree = Math.max(0, Math.min(9, degree + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]));
        const dur = [0.5, 0.5, 0.75, 1, 1.5][Math.floor(Math.random() * 5)] * (i === len - 1 ? 2.2 : 1);
        flute(noteFreq(degree), t, dur);
        t += dur;
      }
      if (Math.random() < 0.35) bell(t + 0.2);
      degree = Math.random() < 0.5 ? 5 : 4; // resolve to Sa / Pa
      nextPhrase = t + 1.2 + Math.random() * 1.6;
    }
  }
  return {
    unlock,
    play() {
      if (!ctx) return;
      ctx.resume();
      const now = ctx.currentTime;
      nextPluck = Math.max(nextPluck, now + 0.05);
      nextPhrase = Math.max(nextPhrase, now + 1.5);
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.9, now + 2.5);
      clearInterval(timer);
      timer = setInterval(schedule, 250);
      schedule();
    },
    pause() {
      if (!ctx) return;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + 0.6);
      clearInterval(timer);
    },
  };
})();

const music = {
  mode: W.music ? "file" : "synth",
  playing: false,
  wanted: false,
  async play() {
    this.wanted = true;
    if (this.mode === "file") {
      try {
        audio.volume = 0;
        await audio.play();
        gsap.to(audio, { volume: 0.85, duration: 2.5, ease: "sine.out" });
      } catch (err) {
        if (err && err.name === "NotAllowedError") return this.setUi(false);
        this.mode = "synth"; // file missing / unsupported → generated raga
        synth.play();
      }
    } else synth.play();
    this.setUi(true);
  },
  pause() {
    this.wanted = false;
    if (this.mode === "file") gsap.to(audio, { volume: 0, duration: 0.5, onComplete: () => audio.pause() });
    else synth.pause();
    this.setUi(false);
  },
  setUi(on) {
    this.playing = on;
    musicBtn.setAttribute("aria-pressed", String(on));
    musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  },
};
audio.addEventListener("error", () => { if (music.mode === "file") { music.mode = "synth"; if (music.wanted) synth.play(); } });
musicBtn.addEventListener("click", () => { synth.unlock(); music.playing ? music.pause() : music.play(); });
document.addEventListener("visibilitychange", () => {
  if (!music.wanted) return;
  if (document.hidden) { music.mode === "file" ? audio.pause() : synth.pause(); }
  else { music.mode === "file" ? audio.play().catch(() => {}) : synth.play(); }
});

/* =========================================================
   3D STAGE (loaded lazily, page works without WebGL)
   ========================================================= */
let stage = null;
import("./stage.js")
  .then((m) => { stage = m.createStage($("#stage")); })
  .catch((e) => console.warn("3D stage unavailable:", e));

/* =========================================================
   SMOOTH SCROLL
   ========================================================= */
const lenis = new Lenis({ lerp: reduced ? 1 : 0.16, smoothWheel: !reduced, wheelMultiplier: 1 });
lenis.stop();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || document.body.classList.contains("is-locked")) return;
  const el = $(a.getAttribute("href"));
  if (!el) return;
  e.preventDefault();
  lenis.scrollTo(el, { offset: a.getAttribute("href") === "#home" ? 0 : -60, duration: 1.6 });
});

/* =========================================================
   MARIGOLD TORAN (door garland)
   ========================================================= */
function buildToran(el) {
  const w = el.parentElement.clientWidth || window.innerWidth;
  const ball = w < 560 ? 20 : 26;
  const n = Math.floor((w + 20) / (ball - 4));
  let html = `<div class="toran__row">${'<span class="toran__ball"></span>'.repeat(n)}</div>`;
  const strands = Math.max(4, Math.round(w / 120));
  for (let i = 0; i <= strands; i++) {
    const x = (i / strands) * 100;
    const centre = x > 36 && x < 64;
    const beads = centre ? 1 : w < 560 ? (i % 2 ? 2 : 3) : (i % 2 ? 3 : 5);
    html += `<div class="toran__strand" style="left:calc(${x.toFixed(2)}% - 10px);animation-delay:${(-(i * 0.7) % 4.5).toFixed(2)}s">${"<i></i>".repeat(beads)}<b></b></div>`;
    if (i < strands) html += `<span class="toran__leaf" style="left:calc(${(x + 50 / strands).toFixed(2)}% - 8px);transform:rotate(${i % 2 ? -12 : 12}deg)"></span>`;
  }
  el.innerHTML = html;
}
const torans = $$("[data-toran]");
torans.forEach(buildToran);
let toranT;
window.addEventListener("resize", () => { clearTimeout(toranT); toranT = setTimeout(() => torans.forEach(buildToran), 200); });

/* =========================================================
   HERO BACKGROUND — cinematic photo slideshow
   (slow Ken Burns moves + cross-fades, loops forever)
   ========================================================= */
const heroSlides = (W.heroSlides || []).filter((s) => s.wide || s.tall);
const slideEls = heroSlides.map((s) => {
  const fig = document.createElement("div");
  fig.className = "hero__slide";
  const pic = document.createElement("picture");
  if (s.wide && s.tall) pic.innerHTML = `<source media="(max-aspect-ratio: 1/1)" srcset="${esc(s.tall)}" />`;
  const img = document.createElement("img");
  img.alt = "";
  img.decoding = "async";
  img.src = s.wide || s.tall;
  const setPos = () => (img.style.objectPosition = (window.innerWidth / window.innerHeight <= 1 ? s.posTall : s.posWide) || "50% 30%");
  setPos();
  window.addEventListener("resize", setPos);
  pic.appendChild(img);
  fig.appendChild(pic);
  $("#heroSlides").appendChild(fig);
  return fig;
});
const KB = [
  [{ scale: 1.04, xPercent: 0, yPercent: 0 }, { scale: 1.16, xPercent: 0, yPercent: -1.5 }],
  [{ scale: 1.16, xPercent: 2, yPercent: 0 }, { scale: 1.06, xPercent: -2, yPercent: 0 }],
  [{ scale: 1.12, xPercent: -2.5, yPercent: 1 }, { scale: 1.12, xPercent: 2.5, yPercent: -1 }],
  [{ scale: 1.15, xPercent: 0, yPercent: 2 }, { scale: 1.05, xPercent: 0, yPercent: -1 }],
];
function startHeroSlides() {
  if (!slideEls.length) return;
  const HOLD = 6.5, FADE = 1.8;
  gsap.set(slideEls, { opacity: 0 });
  gsap.set(slideEls[0], { opacity: 1 });
  if (reduced || slideEls.length === 1) return;
  const tl = gsap.timeline({ repeat: -1 });
  ScrollTrigger.create({ trigger: "#home", start: "top bottom", end: "bottom top", onToggle: (st) => (st.isActive ? tl.resume() : tl.pause()) });
  slideEls.forEach((el, i) => {
    const t = i * HOLD;
    const img = $("img", el);
    const k = KB[i % KB.length];
    tl.fromTo(img, k[0], { ...k[1], duration: HOLD + FADE, ease: "none" }, t);
    if (i > 0) tl.to(el, { opacity: 1, duration: FADE, ease: "sine.inOut" }, t);
  });
  // last slide fades back to the first, then the loop restarts seamlessly
  const tEnd = slideEls.length * HOLD;
  tl.to(slideEls.slice(1), { opacity: 0, duration: FADE, ease: "sine.inOut" }, tEnd);
  tl.fromTo($("img", slideEls[0]), KB[0][0], { ...KB[0][1], duration: FADE, ease: "none" }, tEnd);
}
startHeroSlides();

/* =========================================================
   COVER → OPEN SEQUENCE
   ========================================================= */
const invite = $("#invite");
const heroBits = $$("[data-hero]");
const ganeshaHeroPaths = $$(".ganesha--hero [pathLength]");

gsap.set(heroBits, { opacity: 0, y: 26 });
gsap.set(ganeshaHeroPaths, { strokeDasharray: 1, strokeDashoffset: 1 });
gsap.set(".ganesha--hero", { opacity: 0 });

// cover entrance
if (!reduced) {
  gsap.from(".door--l", { xPercent: -4, duration: 1.6, ease: "power3.out" });
  gsap.from(".door--r", { xPercent: 4, duration: 1.6, ease: "power3.out" });
  gsap.from(".cover .toran", { y: -60, opacity: 0, duration: 1.4, ease: "power3.out", delay: 0.1 });
  gsap.from(".cover__crest > *", { opacity: 0, y: -16, duration: 1.2, stagger: 0.1, ease: "power3.out", delay: 0.2 });
  gsap.from(".plaque", { opacity: 0, y: 40, scale: 0.97, duration: 1.4, ease: "power3.out", delay: 0.25 });
  gsap.from(".lang-pick > *", { opacity: 0, y: 16, duration: 1, stagger: 0.07, ease: "power3.out", delay: 0.6 });
}

const openBtn = $("#openBtn");
const langPick = $("#langPick");
const coverIntroEls = $$(".plaque__body > [hidden]");

/* step 1 — choose Kannada or English first */
$$(".lang-opt", langPick).forEach((b) => b.addEventListener("click", () => {
  if (langPick.dataset.done) return;
  langPick.dataset.done = "1";
  setLang(b.dataset.lang);
  if (reduced) {
    langPick.hidden = true;
    coverIntroEls.forEach((el) => (el.hidden = false));
    openBtn.focus({ preventScroll: true });
    return;
  }
  gsap.timeline()
    .to(b, { scale: 0.96, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out" })
    .to($$(".lang-pick > *", langPick), { opacity: 0, y: -10, duration: 0.3, stagger: 0.03, ease: "power2.in" })
    .add(() => {
      langPick.hidden = true;
      coverIntroEls.forEach((el) => (el.hidden = false));
      openBtn.focus({ preventScroll: true });
    })
    .from(coverIntroEls, { opacity: 0, y: 14, duration: 0.55, stagger: 0.06, ease: "power3.out" });
}));

/* step 2 — "Open Invitation" starts the music and opens the doors */
openBtn.addEventListener("click", () => {
  if (openBtn.disabled) return;
  openBtn.disabled = true;
  synth.unlock();      // must happen inside the tap for iOS
  music.play();
  if (reduced) {
    openInvitation();
    return;
  }
  gsap.to(openBtn, { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", onComplete: openInvitation });
});

function setLang(lang) {
  LANG = lang === "kn" ? "kn" : "en";
  W = CONTENT[LANG];
  try { localStorage.setItem("invite-lang", LANG); } catch {}
  renderText();
  langBtn.textContent = t("switchTo");
  langBtn.setAttribute("aria-label", t("switchLabel"));
  langBtn.lang = LANG === "kn" ? "en" : "kn";
}
const langBtn = $("#langBtn");
langBtn.addEventListener("click", () => {
  setLang(LANG === "kn" ? "en" : "kn");
  gsap.set($$(".hero__name .ch"), { opacity: 1, yPercent: 0, clipPath: "none" });
  ScrollTrigger.refresh();
});

/* step 2 — the doors open */
function openInvitation() {
  const cover = $("#cover");

  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
  // plaque, crest and garland lift away
  tl.to(".plaque", { y: -24, scale: 0.94, opacity: 0, filter: "blur(6px)", duration: 0.75, ease: "power2.in", overwrite: "auto" })
    .to(".cover__crest", { y: -30, opacity: 0, duration: 0.6, ease: "power2.in" }, "<")
    .to(".cover .toran", { y: -90, opacity: 0, duration: 0.8, ease: "power2.in" }, "<")
    // warm light leaks through the seam
    .to(".cover__flare", { opacity: 1, scaleX: 6, duration: 0.55, ease: "power2.out" }, "-=0.25")
    // the photo hero is placed behind the doors BEFORE they swing — no blank/white frame
    .add(() => {
      invite.style.transition = "none";
      cover.style.background = "transparent";
      revealInvite(0.9);
    })
    .to(".door--l", { rotateY: 100, "--shade": 0.55, duration: 2.2 })
    .to(".door--r", { rotateY: -100, "--shade": 0.55, duration: 2.2 }, "<0.06")
    .to(".gate", { scale: 1.18, duration: 2.3, ease: "power2.inOut" }, "<")
    .to(".cover__flare", { scaleX: 14, opacity: 0, duration: 1.4, ease: "power2.out" }, "<0.2")
    .add(() => {
      cover.style.display = "none";
      cover.setAttribute("aria-hidden", "true");
    });
}

function revealInvite(delay = 0) {
  document.body.classList.remove("is-locked");
  invite.classList.add("is-open");
  invite.removeAttribute("aria-hidden");
  musicBtn.classList.add("is-on");
  langBtn.classList.add("is-on");
  window.scrollTo(0, 0);
  lenis.start();
  ScrollTrigger.refresh();
  stage?.burst();

  const heroChars = $$(".hero__name .ch");
  gsap.set(heroChars, { opacity: 0, yPercent: 18, clipPath: "inset(-30% 100% -30% -10%)" });
  const tl = gsap.timeline({ delay, defaults: { ease: "power3.out" } });
  tl.to(".ganesha--hero", { opacity: 1, duration: 0.6 })
    .to(ganeshaHeroPaths, { strokeDashoffset: 0, duration: 2.2, stagger: 0.025, ease: "power2.inOut" }, "<")
    .to(heroBits[0], { opacity: 1, y: 0, duration: 1 }, "-=1.6")
    .to(heroBits[1], { opacity: 1, y: 0, duration: 1 }, "-=0.7")
    // each name is "written" left to right, like a signature
    .to(heroChars, { opacity: 1, yPercent: 0, clipPath: "inset(-30% -10% -30% -10%)", duration: 1.6, stagger: 0.45, ease: "power2.inOut" }, "-=0.6")
    .to(heroBits.slice(2), { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, "-=0.7")
    .add(() => {
      gsap.to(heroChars, { backgroundPosition: "100% 0", duration: 4, ease: "sine.inOut", repeat: -1, yoyo: true, stagger: 0.3 });
    });
}

/* =========================================================
   SCROLL CHOREOGRAPHY
   ========================================================= */
/* blessing scroll: closed until it reaches the screen, then unrolls with the page.
   The bottom rod rides from ~70% to ~92% of the viewport while the cloth spins off it. */
(() => {
  const wrap = $("[data-scroll]");
  if (!wrap) return;
  const sheet = $(".scroll__sheet", wrap);
  const rod = $(".scroll__rod--bottom", wrap);
  const roll = $(".scroll__roll", rod);
  const hint = $(".scroll__hint", wrap);
  let h = sheet.offsetHeight;
  const H = () => (h = sheet.offsetHeight);
  if (reduced) { gsap.set(rod, { y: H }); hint.remove(); return; }
  gsap.set(sheet, { clipPath: "inset(0% 0% 100% 0%)" });
  gsap.from(wrap, { opacity: 0, y: 30, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: wrap, start: "top 92%", once: true } });
  gsap.timeline({
    scrollTrigger: {
      trigger: wrap, start: "top 70%", end: "bottom 92%", scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (st) => {
        const p = st.progress;
        roll.style.setProperty("--roll", `${(p * h).toFixed(1)}px`);   // cloth texture turns as it unrolls
        roll.style.setProperty("--rh", `${(40 - 16 * p).toFixed(1)}px`); // the roll gets thinner
      },
    },
  })
    .to(sheet, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
    .to(rod, { y: H, ease: "none" }, 0)
    .to(hint, { opacity: 0, y: 10, duration: 0.06, ease: "none" }, 0);
})();
$$("[data-reveal]").forEach((el) => {
  gsap.from(el, {
    opacity: 0, y: 50, duration: 1.2, ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
});
$$("[data-tl]").forEach((li, i) => {
  const fromLeft = window.innerWidth > 900 && i % 2 === 1;
  gsap.from($(".tl__body", li), { opacity: 0, x: window.innerWidth > 900 ? (fromLeft ? -60 : 60) : 30, duration: 1.1, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: li, start: "top 85%", once: true } });
  gsap.from($(".tl__node", li), { scale: 0, rotate: -90, duration: 0.9, ease: "back.out(2)", scrollTrigger: { trigger: li, start: "top 85%", once: true } });
  gsap.from($(".tl__when", li), { opacity: 0, y: 20, duration: 1, delay: 0.15, ease: "power3.out", scrollTrigger: { trigger: li, start: "top 85%", once: true } });
});
if (!reduced) {
  $$(".moment img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });
}

/* section photo backgrounds drift slowly against the scroll */
if (!reduced) {
  $$(".section-bg img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });
  });
}

/* photo interludes: frame opens from an inset card to full bleed, image drifts */
$$(".interlude").forEach((sec) => {
  const media = $(".interlude__media", sec), img = $("img", sec), q = $(".interlude__quote", sec);
  if (!reduced) {
    gsap.fromTo([media, $(".interlude__veil", sec)], { clipPath: "inset(14% 10% 14% 10% round 28px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
      scrollTrigger: { trigger: sec, start: "top bottom", end: "top top", scrub: true },
    });
    if (img) gsap.fromTo(img, { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.05, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: true } });
  }
  if (q) gsap.from(q.children, { opacity: 0, y: 40, filter: "blur(6px)", duration: 1.4, stagger: 0.18, ease: "power3.out", scrollTrigger: { trigger: sec, start: "top 45%", once: true } });
});
if (!reduced) {
  const fImg = $(".finale__media img");
  if (fImg) gsap.fromTo(fImg, { scale: 1.2, yPercent: -6 }, { scale: 1.02, yPercent: 0, ease: "none", scrollTrigger: { trigger: ".finale", start: "top bottom", end: "bottom bottom", scrub: true } });
}

ScrollTrigger.create({
  start: 0, end: "max",
  onUpdate: (self) => stage?.setScroll(self.progress, self.getVelocity()),
});


/* 3D tilt on arch portraits */
if (fine && !reduced) {
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
}

/* =========================================================
   SHARE + TOAST
   ========================================================= */
const toastEl = $("#toast");
let toastT;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-on");
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}
$("#shareBtn")?.addEventListener("click", async () => {
  const data = { title: `${W.bride.name} & ${W.groom.name} — ${t("title")}`, text: `${W.tagline}\n${W.dateText}`, url: location.href };
  try {
    if (navigator.share) return await navigator.share(data);
    await navigator.clipboard.writeText(location.href);
    toast(t("copied"));
  } catch (e) {
    if (e.name !== "AbortError") toast(t("shareFail"));
  }
});

/* re-measure once fonts & images settle */
document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener("load", () => ScrollTrigger.refresh());
