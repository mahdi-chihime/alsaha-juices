(() => {
"use strict";
const M = window.MENU, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

/* the colour of the whole screen for each juice */
const BG = { orange: "#ff9a2e", cocktail: "#ff9c7a", chunks: "#ffc46b", strawberry: "#ff8fa0", mango: "#ffc62b", avocado: "#cde59a", pomegranate: "#ff8093", kiwi: "#b4de55", pineapple: "#ffe04a", guava: "#ffb9b0", banana: "#ffe27a", lemonade: "#f4ee62", carrot: "#ffa64d", apple: "#c6e56a", jallab: "#e3ae86" };
const SCALE = [.8, .92, 1.04, .84, 1];
const LOOK = { crepe: ["#ffc071", "photo", "crepe", 454, 280], sweets: ["#ffc4cf", "cut", "ghazl", 720, 519], ashta: ["#d3eda0", "photo", "ashta", 576, 540] }, FIND = "#ffd27a";

/* The phone's own language, if the menu knows it. If not: English. The language button always wins. */
const L = window.LANG, ALL = window.LANGS, RTL = ["ar", "fa", "ur"], SAME = { nb: "no", nn: "no", tl: "fil", in: "id", kmr: "ku" };
const known = c => { c = String(c).toLowerCase().split(/[-_]/)[0]; c = SAME[c] || c; return ALL[c] ? c : ""; };
const pick = () => { const s = store.get("saha-language"); if (s && ALL[s]) return s; for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "ar"])) { const k = known(l); if (k) return k; } return "en"; };
const need = c => L[c] ? Promise.resolve(c) : new Promise(ok => { const e = document.createElement("script"); e.src = `lang/${c}.js`; e.onload = () => ok(L[c] ? c : "en"); e.onerror = () => ok("en"); document.head.append(e); });
let lang = "ar", T = L.ar;
const juices = M.juices.filter(j => !j.hide), sections = M.sections.map(s => ({ ...s, items: s.items.filter(i => !i.hide) })).filter(s => s.items.length);
const name = o => T.names[o.id] || o[lang] || o.en, sub = o => lang === "ar" ? o.en : o.ar, subLang = () => lang === "ar" ? "en" : "ar";
const secName = s => T[s.id + "All"] || (lang === "ar" ? s.ar : s.en), tab = s => T[s.id] || secName(s), sizes = () => [T.small, T.medium, T.large, T.ml, T.litre];
/* numbers the way each language writes them, always with 0-9 */
const PLAIN = ["ar", "en", "fa", "ur", "hi", "bn", "am", "ku", "fil", "zh", "ja", "ko"]; let nf, uf;
const num = n => nf(n), usd = k => uf(k * 1000 / M.rate), ll = k => num(k * 1000), cur = () => lang === "ar" ? "ل.ل" : "LL", money = k => lang === "ar" ? `${ll(k)} ل.ل` : `LL ${ll(k)}`;
const numbers = () => { if (PLAIN.includes(lang)) { nf = n => n.toLocaleString("en-US"); uf = n => "$" + n.toFixed(2); return; } const a = new Intl.NumberFormat(lang + "-u-nu-latn", { useGrouping: true }), b = new Intl.NumberFormat(lang + "-u-nu-latn", { style: "currency", currency: "USD", currencyDisplay: "narrowSymbol" }); nf = n => a.format(n); uf = n => b.format(n); };
const priceOf = (o, i) => i == null ? o.price : i < 3 ? o.cups && o.cups[i] : o.bottles && o.bottles[i - 3];
const find = id => juices.find(j => j.id === id) || sections.flatMap(s => s.items).find(i => i.id === id);

/* ---------- the cup ---------- */
let showing = "", at = 0, size = 1, stage = null, floodN = 0, kind = "cups";
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const CUP = '<svg viewBox="0 0 24 30" style="--h:H"><path d="M4 8h16l-2 20H6zM13 8l2-7"/></svg>', BOT = '<svg viewBox="0 0 24 34" style="--h:H"><path d="M9 1h6v5l4 5v20a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V11l4-5z"/></svg>';
function fit() { const h = $("#title h1"), wide = matchMedia("(min-width:760px) and (min-aspect-ratio:1/1)").matches, box = wide ? root.clientWidth * .36 : root.clientWidth - 28; h.classList.remove("two"); h.style.setProperty("--fs", "100px"); const w = h.scrollWidth && (() => { const r = document.createRange(); r.selectNodeContents(h); return r.getBoundingClientRect().width / (h.getBoundingClientRect().width / h.offsetWidth || 1); })() || 1; const top = Math.min(wide ? 190 : 112, $("#stage").clientHeight * (wide ? .22 : .145)); let fs = Math.min(top, 100 * box / w); if (fs < 46 && /\s/.test(h.textContent)) { /* long names take two lines */ h.classList.add("two"); fs = Math.min(56, top * .56); h.style.setProperty("--fs", fs + "px"); while (fs > 24 && (h.scrollWidth > h.clientWidth + 1 || h.offsetHeight > fs * 2.4)) h.style.setProperty("--fs", (fs -= 2) + "px"); } h.style.setProperty("--fs", fs + "px"); }
function paint(dir = 0) {
  const j = juices[at], t = $("#title"); t.classList.remove("in");
  t.firstElementChild.textContent = name(j); t.lastElementChild.textContent = sub(j); t.lastElementChild.lang = subLang(); fit();
  if (dir) { t.style.setProperty("--d", dir); void t.offsetWidth; t.classList.add("in"); }
  if (!priceOf(j, size)) size = 1;
  const n = j.bottles ? 5 : 3;
  $("#sizes").innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" role="radio" data-i="${i}" aria-checked="${i === size}" tabindex="${i === size ? 0 : -1}">${(i < 3 ? CUP : BOT).replace("H", [22, 27, 32, 28, 35][i] + "px")}<span>${esc(sizes()[i])}</span></button>`).join(""); { const b = $$("#sizes button"); if (b.slice(0, 3).some(x => x.lastElementChild.offsetWidth > x.clientWidth)) b.slice(0, 3).forEach((x, i) => { x.setAttribute("aria-label", sizes()[i]); x.lastElementChild.textContent = "SML"[i]; }); }
  cost();
  $$("#rail button").forEach((b, i) => { b.setAttribute("aria-current", i === at); if (i === at) { const r = $("#rail"); const x = b.getBoundingClientRect(), y = r.getBoundingClientRect(); r.scrollBy({ left: x.left + x.width / 2 - y.left - y.width / 2, behavior: dir && !calm.matches ? "smooth" : "auto" }); } });
}
function cost() { const p = priceOf(juices[at], size); $("#price").innerHTML = `<b class="n">${lang === "ar" ? `${ll(p)} <small>ل.ل</small>` : `<small>LL</small> ${ll(p)}`}</b><span class="n" dir="ltr">${usd(p)}</span>`; $("#add").textContent = T.add; }
/* while scrolling the colour glides, on a swipe it rises like juice */
const setC = c => { setC.c = c; root.style.setProperty("--c", c); $$(".flood,.cover,.under").forEach(e => e.style.setProperty("--c", c)); $("#sizes").style.setProperty("--cc", c); };
const tint = c => { if (tint.c === c) return; tint.c = c; $$(".flood i").forEach(x => x.classList.remove("up")); root.classList.add("glide"); setC(c); $('meta[name="theme-color"]').content = c; };
function color(c, now) { now = now || document.body.classList.contains("near"); tint.c = c; root.classList.remove("glide");
  if (now) setC(c); $('meta[name="theme-color"]').content = c;
  if (now || calm.matches) { setC(c); $$(".flood i").forEach(x => x.classList.remove("up")); return; }
  const [a, b] = $$(".flood i"), i = floodN++ % 2 ? b : a, o = i === a ? b : a; i.classList.remove("up"); i.style.setProperty("--f", c); i.style.zIndex = floodN; o.style.zIndex = 0; void i.offsetWidth; i.classList.add("up");
  i.onanimationend = e => { if (e.animationName === "up" && tint.c === c) { setC(c); i.classList.remove("up"); o.classList.remove("up"); } };
}
let pic = ""; const still = () => { const w = $("#now"); if (!document.body.classList.contains("live") || document.body.classList.contains("soon")) w.src = `img/${pic || "juice/" + juices[at].id}.webp`; const s = $("#still"); if (!document.body.classList.contains("live")) s.src = `img/juice/${juices[at].id}.webp`; };
function go(i, dir) { i = (i + juices.length) % juices.length; if (i === at) return; const d = dir || (i > at ? 1 : -1); at = i; const x = root.dir === "rtl" ? -d : d; paint(x); color(BG[juices[at].id] || "#ff9a2e"); if (stage) { stage.show("juice"); stage.flavor(juices[at].id, -x); stage.size(SCALE[size], size > 2); prep(); } last = ["juice", juices[at].id, [SCALE[size], size > 2]].join(); showing = juices[at].id; still(); store.set("saha-juice", juices[at].id); }
/* neighbours of this juice first, then the list from top to bottom */
function prep() { const n = juices.length, food = sections.map(s => s.items.map(o => [s.id, o.id]).filter(([k, id]) => (window.JuiceStage.food[k] || []).includes(id))); stage.want([...[1, n - 1].map(i => ["juice", juices[(at + i) % n].id]), ...food.filter(f => f.length).map(f => f[0]), ["find", "pin"], ...[2, 3].map(i => ["juice", juices[(at + i) % n].id]), ...juices.map(j => ["juice", j.id]), ...food.flat()].filter((q, i, l) => l.findIndex(z => z[0] === q[0] && z[1] === q[1]) === i)); }
function setSize(i, focus) { size = i; $$("#sizes button").forEach((b, k) => { b.setAttribute("aria-checked", k === i); b.tabIndex = k === i ? 0 : -1; if (k === i && focus) b.focus(); }); cost(); stage && stage.size(SCALE[i], i > 2); last = ["juice", juices[at].id, [SCALE[i], i > 2]].join(); }
function rail() { $("#rail").innerHTML = juices.map((j, i) => `<button type="button" data-i="${i}" aria-label="${esc(name(j))}"><img src="img/fruit/${j.id}.webp" width="160" height="160" alt="" ${i > 6 ? 'loading="lazy"' : ""}></button>`).join(""); }

/* swipe */
{ const el = $("#touch"); let x0 = null, y0, t0, dx = 0;
  el.addEventListener("pointerdown", e => { x0 = e.clientX; y0 = e.clientY; t0 = e.timeStamp; dx = 0; el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", e => { if (stage && !calm.matches && e.pointerType === "mouse") stage.look(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); if (x0 === null) return; dx = e.clientX - x0; stage && !calm.matches && stage.drag(Math.max(-1, Math.min(1, dx / innerWidth * 1.3))); });
  const end = e => { if (x0 === null) return; const v = Math.abs(dx) / Math.max(1, e.timeStamp - t0), ok = e.type === "pointerup" && Math.abs(dx) > 24 && (Math.abs(dx) > innerWidth * .16 || v > .35); x0 = null; stage && stage.drag(0); if (ok) { const n = (dx > 0) === (root.dir === "rtl") ? 1 : -1; go(at + n, n); } };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end); }
const side = s => { const n = (s > 0) === (root.dir !== "rtl") ? 1 : -1; go(at + n, n); };
$("#prev").onclick = () => side(-1); $("#next").onclick = () => side(1);
$("#rail").onclick = e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); };
$("#sizes").onclick = e => { const b = e.target.closest("button"); if (b) setSize(+b.dataset.i); };
$("#sizes").onkeydown = e => { const k = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!k) return; e.preventDefault(); const n = juices[at].bottles ? 5 : 3, d = /Left|Right/.test(e.key) && root.dir === "rtl" ? -k : k; setSize((size + d + n) % n, true); };
addEventListener("keydown", e => { if (/^Arrow(Left|Right)$/.test(e.key) && !e.target.closest("#sizes,#kind,dialog,#rail") && scrollY < innerHeight / 2 && !$("dialog[open]")) side(e.key === "ArrowRight" ? 1 : -1); });

/* ---------- the list ---------- */
const cell = (o, i) => { const p = priceOf(o, i); return p ? `<button type="button" class="p" data-id="${o.id}"${i == null ? "" : ` data-s="${i}"`} aria-label="${esc(name(o))}${i == null ? "" : ", " + esc(sizes()[i])}, ${ll(p)} ${cur()}, ${usd(p)}"><span class="n">${ll(p)}</span><small class="n" dir="ltr">${usd(p)}</small></button>` : `<span class="none">–</span>`; };
const nm = o => `<span class="nm"><b>${esc(name(o))}</b>${name(o) === sub(o) ? "" : `<small lang="${subLang()}">${esc(sub(o))}</small>`}</span>`;
function list() {
  const cols = kind === "cups" ? [0, 1, 2] : [3, 4], b = $("#juices"); b.style.setProperty("--k", cols.length);
  b.innerHTML = `<div class="under" style="--c:${setC.c}"></div><div class="row cols"><div id="kind" role="radiogroup" aria-label="${esc(T.kind)}">${["cups", "bottles"].map(k => `<button type="button" role="radio" aria-checked="${k === kind}" aria-label="${esc(T[k])}" data-k="${k}"><span>${esc(T[k])}</span></button>`).join("")}</div>${cols.map(i => `<span aria-hidden="true">${esc(sizes()[i])}</span>`).join("")}</div>` + juices.map(j => `<div class="row d" data-k="juice" data-f="${j.id}"><button type="button" class="go" aria-label="${esc(T.see)}: ${esc(name(j))}"><img src="img/fruit/${j.id}.webp" width="160" height="160" alt="" loading="lazy">${nm(j)}</button>${cols.map(i => cell(j, i).replace('<span class="n">', `<em>${esc(sizes()[i])}</em><span class="n">`)).join("")}</div>`).join("");
}
function rest() {
  $("#rest").innerHTML = sections.map(s => { const [, k, img, w, h] = LOOK[s.id] || []; return `<section id="${s.id}" class="sec"><div class="wrap"><h2 class="d">${esc(secName(s))}</h2>${s.items.map(o => `<div class="item d" data-k="${s.id}" data-f="${o.id}">${nm(o)}${o.byWeight ? `<span class="wt">${esc(T.weight)}</span>` : o.cups ? `<span class="tri">${[0, 1, 2].map(i => cell(o, i).replace('<span class="n">', `<em>${esc(sizes()[i])}</em><span class="n">`)).join("")}</span>` : cell(o)}</div>`).join("")}${img ? `<div class="pic ${k} d"><img src="img/${img}.webp" width="${w}" height="${h}" alt="${esc(secName(s))}" loading="lazy"></div>` : ""}</div></section>`; }).join("");
  G.cur = null; $("#tabs").innerHTML = `<i class="pill" aria-hidden="true"><img alt="" width="30" height="30"></i>` + [{ id: "juice" }, ...sections].map(s => `<a href="#${s.id}"><span>${esc(tab(s))}</span></a>`).join("") + `<a href="#find" aria-label="${esc(T.where)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.500A7.5 7.5 0 0 0 12 2Zm0 10.200a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.600Z"/></svg></a>`;
}
/* cups or bottles: the switch stays on screen, the list keeps its place. A sideways swipe on the list does the same */
const kindFit = () => { const k = $("#kind"); if ([...k.children].some(b => b.firstElementChild.offsetWidth > b.clientWidth - 14) || k.scrollWidth > k.clientWidth + 1 || k.offsetWidth > k.parentElement.children[1].offsetLeft + (root.dir === "rtl" ? 1e4 : 0) - k.offsetLeft) { k.classList.add("pic"); [CUP, BOT].forEach((v, i) => k.children[i].innerHTML = v.replace("H", "24px")); } };
function toKind(k) { if (k === kind) return; const was = $("#kind").contains(document.activeElement); kind = k; pickSize = null; list(); measure(); last = ""; serve(); if (was) $(`#kind [data-k=${k}]`).focus({ preventScroll: true });
  if (!calm.matches) { const h = innerHeight; $$("#juices .p").forEach(p => { const t = p.getBoundingClientRect().top; if (t > 0 && t < h) /* only the numbers turn, so the button can be tapped at once */ [...p.children].forEach(c => c.animate([{ transform: "rotateX(80deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, delay: Math.max(0, (t - G.edge) * .25), fill: "backwards", easing: "ease-out" })); }); } }
$("#juices").addEventListener("click", e => { const b = e.target.closest("#kind button"); if (b) toKind(b.dataset.k); });
$("#juices").addEventListener("keydown", e => { if (/^Arrow/.test(e.key) && e.target.closest("#kind")) { e.preventDefault(); toKind(kind === "cups" ? "bottles" : "cups"); } });
{ let x = 0, y = 0, id = null, swiped = false, at = -1e9, tap = null, late = 0; const L = $("#juices"), now = () => performance.now();
  L.addEventListener("pointerdown", e => { swiped = false; late = 0; id = e.pointerType === "mouse" ? null : e.pointerId; x = e.clientX; y = e.clientY; tap = id !== null && now() - at < 800 ? e.target.closest(".p") : null; });
  L.addEventListener("pointermove", e => { if (e.pointerId !== id) return; const dx = e.clientX - x, dy = e.clientY - y; if (Math.hypot(dx, dy) > 10) tap = null; if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8) { id = null; swiped = true; at = now(); toKind(kind === "cups" ? "bottles" : "cups"); } });
  L.addEventListener("pointercancel", () => { tap = null; });
  /* browsers drop some taps that come right after a swipe: if no click follows, the tap still counts, once */
  L.addEventListener("pointerup", () => { const t = tap; if (t) setTimeout(() => { if (tap !== t) return; t.click(); late = now() + 500; }, 70); });
  L.addEventListener("click", e => { if (e.detail && (swiped || now() < late)) { swiped = false; late = 0; e.stopPropagation(); e.preventDefault(); } tap = null; }, true); }
$("#menu").addEventListener("click", e => { const p = e.target.closest(".p"), g = e.target.closest(".go"); if (p) { const s = p.dataset.s === undefined ? null : +p.dataset.s, r = p.closest("[data-f]"); add(p.dataset.id, s); p.classList.add("hit"); setTimeout(() => p.classList.remove("hit"), 450); if (r && r.dataset.k === "juice") pickSize = { id: r.dataset.f, s }; force = r; serve(); fly(p); } if (g) toFocus(g.closest("[data-f]")); });
/* a tapped price drops into the order bar */
function fly(p) { const b = $("#bar"); if (calm.matches || b.hidden || !p.animate) return; const r = p.getBoundingClientRect(), t = b.getBoundingClientRect(), i = document.createElement("i"); i.className = "fly"; i.style.cssText = `left:${r.left + r.width / 2 - 14}px;top:${r.top + r.height / 2 - 14}px`; document.body.append(i); const x = t.left + t.width / 2 - r.left - r.width / 2, y = t.top + t.height / 2 - r.top - r.height / 2; i.animate([{ transform: "scale(.4)" }, { transform: `translate(${x * .35}px,${Math.min(-40, y * .1 - 40)}px) scale(1.25)`, offset: .35 }, { transform: `translate(${x}px,${y}px) scale(.5)` }], { duration: 620, easing: "cubic-bezier(.45,.05,.6,1)" }).onfinish = () => { i.remove(); b.animate([{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }], 260); }; }
$("#add").onclick = () => { add(juices[at].id, size); };

/* ---------- the order ---------- */
let order = []; try { order = JSON.parse(store.get("saha-order") || "[]").filter(l => { const o = find(l.id); return o && l.q > 0 && priceOf(o, l.s); }); } catch {}
let tm; const say = t => { const s = $("#say"); s.textContent = t; s.classList.add("on"); clearTimeout(tm); tm = setTimeout(() => s.classList.remove("on"), 1500); };
const what = l => { const o = find(l.id), sec = sections.find(s => s.items.includes(o)); return { o, sec, size: l.s == null ? "" : sizes()[l.s], p: priceOf(o, l.s) * l.q }; };
const label = l => { const w = what(l), pre = w.sec && w.sec.id === "crepe" ? T.crepe + ": " : ""; return pre + name(w.o) + (w.size ? ", " + w.size : ""); };
/* the counter reads Arabic, so an order in another language carries the Arabic too */
const AR = L.ar, plain = k => (k * 1000).toLocaleString("en-US"), arabic = l => { const w = what(l); return (w.sec && w.sec.id === "crepe" ? "كريب " : "") + w.o.ar + (l.s == null ? "" : "، " + [AR.small, AR.medium, AR.large, AR.ml, AR.litre][l.s]); };
function add(id, s) { const l = order.find(l => l.id === id && l.s === s); l ? l.q++ : order.push({ id, s, q: 1 }); bill(); stage && stage.hop(); say(`${T.added} ${label({ id, s })}`); }
function bill() {
  store.set("saha-order", JSON.stringify(order)); const n = order.reduce((a, l) => a + l.q, 0), k = order.reduce((a, l) => a + what(l).p, 0), tot = money(k);
  $("#bar").hidden = $("#bagtop").hidden = !n; if (document.body.classList.contains("ordered") !== !!n) { document.body.classList.toggle("ordered", !!n); if (G.hero) measure(); } $("#bar").innerHTML = `<span>${T.order} (${n})</span><span><span class="n">${tot}</span> · <span class="n" dir="ltr">${usd(k)}</span></span>`; $("#bagtop").textContent = `${T.order} (${n})`;
  $("#lines").innerHTML = order.map((l, i) => { const w = what(l); return `<li><span class="nm"><b>${esc(label(l))}</b>${lang === "ar" ? "" : `<small lang="ar" dir="rtl">${esc(arabic(l))}</small>`}<small><span class="n">${ll(w.p)}</span> ${cur()} · <span class="n" dir="ltr">${usd(w.p)}</span></small></span><span class="q"><button type="button" data-i="${i}" data-d="-1" aria-label="${T.less}: ${esc(label(l))}">−</button><b>${l.q}</b><button type="button" data-i="${i}" data-d="1" aria-label="${T.more}: ${esc(label(l))}">+</button></span></li>`; }).join("");
  $("#total").innerHTML = `<span>${T.total}</span><span><b class="n">${tot}</b> <span class="n" dir="ltr">${usd(k)}</span></span>`;
  $("#send").href = `https://wa.me/${M.whatsapp}?text=` + encodeURIComponent((lang === "ar" ? [T.hello, ...order.map(l => `${l.q} × ${label(l)}: ${money(what(l).p)}`), `${T.total}: ${tot} (${usd(k)})`] : [AR.hello, ...order.flatMap(l => [`${l.q} × ${arabic(l)}: ${plain(what(l).p)} ل.ل`, `(${label(l)})`]), `${AR.total}: ${plain(k)} ل.ل ($${(k * 1000 / M.rate).toFixed(2)})`]).join("\n")); if (!n && $("#order").hasAttribute("open")) shut($("#order"));
}
$("#lines").onclick = e => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.i, d = +b.dataset.d; order[i].q += d; if (order[i].q < 1) order.splice(i, 1); bill(); const n = $(`#lines [data-i="${Math.min(i, order.length - 1)}"][data-d="${d}"]`); n && n.focus(); };
/* older phones have no real dialog: it opens as a plain sheet */
const show = d => { if (d.showModal) d.showModal(); else { d.classList.add("old"); d.setAttribute("open", ""); scrolled(); } }, shut = d => { if (d.close) d.close(); else { d.removeAttribute("open"); scrolled(); } };
const open = () => show($("#order")); $("#bar").onclick = open; $("#close").onclick = () => shut($("#order")); $("#order").onclick = e => { if (e.target === e.currentTarget) shut(e.currentTarget); };
{ const b = document.createElement("button"); b.id = "bagtop"; b.type = "button"; b.hidden = true; b.onclick = open; $("#lang").before(b); }

/* ---------- language ---------- */
function speak() { spoke = true;
  T = L[lang]; T.names = T.names || {}; numbers(); root.lang = lang; root.dir = RTL.includes(lang) ? "rtl" : "ltr"; root.classList.toggle("sys", !/^(ar|fa|ur)$/.test(lang) && /[^\u0000-\u024f\u1e00-\u1eff\u2000-\u206f]/.test(T.juice + T.order)); $("#lang span").textContent = ALL[lang]; $("#lang").setAttribute("aria-label", T.language + ": " + ALL[lang]); $$("[data-t]").forEach(e => e.textContent = T[e.dataset.t]);
  const r = root.dir === "rtl"; $("#prev").setAttribute("aria-label", r ? T.next : T.prev); $("#next").setAttribute("aria-label", r ? T.prev : T.next); $$(".x").forEach(b => b.setAttribute("aria-label", T.close)); $("#sizes").setAttribute("aria-label", T.size); $("#stage").setAttribute("aria-label", T.juice);
  stage && stage.side(r ? -1 : 1); $("#rate").textContent = `$1 = ${money(M.rate / 1000)}`; $("#addr").innerHTML = `<span lang="ar" dir="rtl">${esc(M.address.ar)}</span>` + (lang === "ar" ? "" : `<span lang="en" dir="ltr">${esc(M.address.en)}</span>`); rail(); paint(); list(); rest(); bill(); measure();
  $("#all").innerHTML = Object.keys(ALL).map(c => `<button type="button" lang="${c}" data-c="${c}" aria-pressed="${c === lang}">${ALL[c]}</button>`).join("");
}
/* the last language asked for wins, however late the others arrive */
let asked = 0, spoke = false; const to = (c, chosen) => { const n = ++asked; return need(c).then(got => { if (n !== asked) return; lang = got; if (chosen && got === c) store.set("saha-language", c); speak(); }); };
$("#lang").onclick = () => show($("#langs")); $("#langs").onclick = e => { const b = e.target.closest("[data-c]"); if (b) to(b.dataset.c, true); if (b || e.target === e.currentTarget || e.target.closest(".x")) shut($("#langs")); };
$("#map").href = M.map;
$("#wa").href = "https://wa.me/" + M.whatsapp; $("#wa span").textContent = M.phone; $("#ig").href = "https://www.instagram.com/" + M.instagram.toLowerCase() + "/"; $("#ig span").textContent = M.instagram;

/* ---------- scrolling: the 3D stays, the list rolls under it ---------- */
let shown = "juice", D = [], F = [], G = {}, pickSize = null, force = null, last = "", holdT = 0, lastT = 0;
const top0 = e => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };
function measure() {
  if (!$("#juices .cols")) return; /* slow internet: the words are not here yet, it is measured when they are */
  const vh = innerHeight, w = $("#menu>.win"), side = getComputedStyle($("#menu")).display === "grid", bar = 61, wh = w.offsetHeight, cols = $("#juices .cols").offsetHeight;
  G = { vh, side, bar, hero: $("#stage").offsetHeight, edge: bar + (side ? 0 : wh), cols, win: side ? { x: w.getBoundingClientRect().left + w.offsetWidth / 2, y: bar + wh / 2, w: w.offsetWidth * .92, h: Math.min(wh * .92, w.offsetWidth * .92) } : { x: innerWidth / 2, y: bar + wh / 2, w: innerWidth, h: wh }, find: top0($("#find")) };
  /* how far to scroll until the list sits under the 3D: it follows the first screen with no gap */
  G.run = side ? G.hero : Math.max(120, G.hero - wh);
  const J = $("#juices"); J.classList.remove("big"); J.classList.toggle("big", $$("#juices .p").some(e => e.scrollWidth > e.clientWidth + 1)); /* very big phone text: prices go under the name */
  G.tabs = $$("#tabs a").map(a => Math.max(44, a.firstElementChild.getBoundingClientRect().width + 2 * parseFloat(getComputedStyle(a).paddingInlineEnd))); G.cur = null;
  kindFit(); G.cols = $("#juices .cols").offsetHeight; $("#juices").style.setProperty("--ch", G.cols + "px"); stage && stage.refit(); D = $$("#menu .d").map(e => ({ e, y: top0(e), h: e.offsetHeight, k: "" })); F = D.filter(d => d.e.dataset.f); scrolled();
}
function toFocus(r) { const d = F.find(f => f.e === r); if (d) scrollTo({ top: tall(d) ? d.y - G.edge - G.cols - 6 : d.y + d.h / 2 - G.line, behavior: calm.matches ? "auto" : "smooth" }); }
/* with very big phone text a line can be taller than the space */
const tall = d => d.h > 130;
let tick = 0;
function scrolled() {
  tick = 0; if (!G.hero) return; const y = Math.max(0, scrollY), vh = innerHeight, p = Math.min(1, y / G.run), edge = G.edge + G.cols, still = calm.matches; G.line = edge + Math.max(34, (vh - edge) * .28);
  document.body.classList.toggle("atcup", p < .55); /* the controls fade as they roll over the cup, but only after all of them have been on the screen */
  const f0 = Math.max(0, Math.min(1, G.side || document.body.classList.contains("live") ? (y - Math.max(0, G.hero + 61 - vh)) / G.run : (p - .74) * 2.4)), /* still pictures: nothing rolls over the cup, so only at the very end */ ps = f0.toFixed(2); if (ps !== G.ps) { G.ps = ps; $("#stage").style.setProperty("--p", ps); $("#more").style.setProperty("--p", ps); [.23, .3, .45].forEach((v, i) => document.body.classList.toggle("gone" + i, f0 >= v)); }
  document.body.classList.toggle("docked", p > .84); if (p > .4 !== document.body.classList.contains("near")) { if (p > .4 && setC.c !== tint.c) color(tint.c, true); /* the cover and the page must have one colour */ document.body.classList.toggle("near", p > .4); }
  /* how fast the page moves, in pixels per millisecond */
  const now = performance.now(), fast = Math.abs(y - G.y) / Math.max(8, now - G.t) > 1.4; G.y = y; G.t = now;
  let best = null, bd = 1e9; for (const d of F) { const c = Math.max(0, Math.abs(d.y + d.h / 2 - y - G.line) - (tall(d) ? d.h / 2 : 0)); if (c < bd) { bd = c; best = d; } }
  for (const d of D) { const c = d.y + d.h / 2 - y, lim = d.e.dataset.k === "juice" ? edge : G.edge, big = tall(d), up = big ? 0 : Math.max(0, Math.min(1, (lim + Math.min(d.h, 80) * .5 - (c - d.h / 2) - 4) / (Math.min(d.h, 90) * .9 + 14))), dn = big ? 0 : Math.max(0, Math.min(1, (c - vh + 130) / 170)), on = d === best && p > .8, k = [up.toFixed(2), dn.toFixed(2), on].join(); if (k === d.k) continue; d.k = k;
    d.e.classList.toggle("on", on); d.e.style.cssText = big || still ? "" : `transform:perspective(620px) rotateX(${(up * 46 - dn * 38).toFixed(1)}deg) scale(${(1 - dn * .1 + (on ? .015 : 0)).toFixed(3)});opacity:${(1 - dn * .35).toFixed(2)}`; }
  const f = G.find - y, atFind = f < G.line + 40 || (p === 1 && y + vh > document.documentElement.scrollHeight - 4); G.now = best; G.atFind = atFind; G.p = p;
  if (stage) { stage.hero(G.hero); stage.view({ p, y, win: { ...G.win, y: G.win.y + Math.max(0, G.run - y), fix: y >= G.run } }); stage.active(!document.hidden && !document.querySelector("dialog[open]")); }
  const at = $$("#tabs a"), ids = ["juice", ...sections.map(s => s.id), "find"], cur = p < .5 ? "" : atFind ? "find" : best && best.e.dataset.k; if (cur !== G.cur) { G.cur = cur; ids.forEach((id, i) => at[i].setAttribute("aria-current", id === cur)); pill(Math.max(0, ids.indexOf(cur))); }
  if (!fast || cur !== "juice") token(!cur || cur === "juice" ? "fruit/" + (cur && best ? best.e.dataset.f : juices[G_at()].id) : cur === "find" ? "" : "tab/" + cur);
  /* a new section shows at once. Inside a section a fast flick pours nothing: the cup waits until the page slows down */
  clearTimeout(holdT); const sec = p < .72 ? "juice" : atFind ? "find" : best ? best.e.dataset.k : "juice"; if (sec !== shown) serve(); else if (fast) holdT = setTimeout(scrolled, 130); else if (now - lastT > 330) serve(); else holdT = setTimeout(serve, 90);
}
/* the bar at the top: a dark pill glides to the section, and carries a picture of the line being read */
const G_at = () => at;
/* with a keyboard, going back to a faded control shows it again */
$("#stage").addEventListener("focusin", e => { if (G.p > .2 && e.target.matches(":focus-visible")) scrollTo({ top: 0, behavior: "instant" }); });
function pill(i) { const w = G.tabs, el = $("#tabs .pill"), n = $("#tabs"), x = w.slice(0, i).reduce((a, b) => a + b, 0), wide = w[i] + (i < w.length - 1 ? 30 : 0), r = root.dir === "rtl" ? -1 : 1; el.style.width = wide + "px"; el.style.transform = `translateX(${r * x}px)`; n.scrollTo({ left: r * (x + wide / 2 + 4 - n.clientWidth / 2), behavior: calm.matches || !document.body.classList.contains("docked") ? "auto" : "smooth" }); }
function token(t) { const m = $("#tabs .pill img"); if (m.dataset.t === t) return; const first = !m.dataset.t; m.dataset.t = t; m.style.visibility = t ? "" : "hidden"; if (!t) return; m.src = `img/${t}.webp`; if (!first && !calm.matches && m.animate && document.body.classList.contains("docked")) m.animate([{ transform: "rotate(-200deg) scale(.35)" }, { transform: "rotate(14deg) scale(1.14)", offset: .7 }, { transform: "none" }], { duration: 420, easing: "ease-out" }); }
/* put what the reader is looking at into the 3D */
const PIC = (k, id) => k === "juice" ? "juice/" + id : k === "find" ? "logo" : (LOOK[k] || [])[2] || "logo";
function serve() {
  if (!juices.length) return; lastT = performance.now(); const r = force || (G.now && G.now.e), hero = G.p < .72 && !force; force = null; let k = "juice", id = juices[at].id, sz = [SCALE[size], size > 2], c = BG[id] || "#ff9a2e";
  if (!hero && G.atFind) { k = "find"; id = "pin"; c = FIND; } else if (!hero && r) { k = r.dataset.k; id = r.dataset.f; if (k === "juice") { const s = pickSize && pickSize.id === id && pickSize.s != null ? pickSize.s : kind === "cups" || !juices.find(j => j.id === id).bottles ? 1 : 3; sz = [SCALE[s], s > 2]; c = BG[id] || c; } else c = (LOOK[k] || ["#ffd27a"])[0]; }
  const key = [k, id, sz].join(); if (key === last) return;
  /* never wait for the 3D: the juice changes colour now and its fruit follows. Food takes over when it is ready */
  shown = k;
  if (stage && !stage.has(k, id)) { stage.want([[k, id]], true); if (k !== "juice" && !calm.matches) { last = ""; tint(c); clearTimeout(holdT); holdT = setTimeout(serve, 90);
    /* until it is ready: another dish of the same section, or its photo. Never something from another section */
    const other = F.map(d => d.e.dataset).find(d => d.k === k && stage.has(k, d.f)); document.body.classList.toggle("soon", !other); if (other) stage.show(k, other.f); else { pic = PIC(k, id); still(); } return; } }
  document.body.classList.remove("soon");
  last = key; showing = k === "juice" ? id : showing; if (!hero || tint.c !== c) tint(c); if (!stage) { pic = PIC(k, id); still(); return; }
  stage.show(k, id); if (k === "juice") { stage.flavor(id, 1); stage.size(...sz); }
}
addEventListener("scroll", () => { tick = tick || requestAnimationFrame(scrolled); }, { passive: true }); document.addEventListener("visibilitychange", scrolled); $$("dialog").forEach(d => { d.addEventListener("close", scrolled); });
let rw = innerWidth, rh = innerHeight; addEventListener("resize", () => { if (innerWidth !== rw) { rw = innerWidth; fit(); measure(); } else if (Math.abs(innerHeight - rh) > 120) { measure(); } rh = innerHeight; });
if (window.ResizeObserver) new ResizeObserver(() => { clearTimeout(measure.t); measure.t = setTimeout(measure, 60); }).observe($("#menu"));

/* ---------- start ---------- */
const saved = juices.findIndex(j => j.id === store.get("saha-juice")); if (saved > 0) at = saved;
color(BG[juices[at].id], true); still(); setTimeout(() => { if (!spoke) { lang = "en"; speak(); } }, 1200); /* slow internet: prices in English first */ to(pick()).then(() => { document.fonts && document.fonts.ready.then(() => { fit(); measure(); }); });
const live = on => { document.body.classList.toggle("live", on); measure(); };
const no3d = () => { if (/[?&]flat\b/.test(location.search)) return true; if (navigator.connection && navigator.connection.saveData) return true; try { const c = document.createElement("canvas"), g = c.getContext("webgl2"); if (!g) return true; g.getExtension("WEBGL_lose_context")?.loseContext(); return false; } catch { return true; } };
function start3d() { if (no3d()) return; const s = document.createElement("script"); s.src = "stage.js"; s.onload = () => { try { const st = window.JuiceStage.create($("#gl"), { onFirst() { live(true); }, onWeak() { stage = null; st.active(false); live(false); last = ""; still(); } }); st.calm(calm.matches); calm.addEventListener("change", () => st.calm(calm.matches)); st.side(root.dir === "rtl" ? -1 : 1); st.size(SCALE[size], size > 2); st.flavor(juices[at].id, 1); stage = st; last = ""; scrolled(); prep(); st.start(); $("#gl").addEventListener("webglcontextlost", () => { stage = null; live(false); last = ""; still(); }); window.__stage = st; } catch (e) { stage = null; document.body.classList.remove("live"); still(); } }; document.body.append(s); }
/* the section photos early, so a fast scroll never meets an empty place */
addEventListener("load", () => setTimeout(() => { photos.push(...["find", ...sections.map(s => s.id)].map(k => Object.assign(new Image(), { src: `img/${PIC(k)}.webp` }))); }, 900)); const photos = [];
if (document.readyState === "complete") start3d(); else addEventListener("load", start3d);
})();
