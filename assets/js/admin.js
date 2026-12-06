"use strict";
/* Qazaq House — admin page. Reads registrations from the Google Apps Script backend. */

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const URL_ = SITE.registrationUrl || "";
const ST_COLOR = {New:"#D6B276", Confirmed:"#15803D", Cancelled:"#9CA3AF"};
const TYPE_N = {event:"Event", course:"Class", club:"Club", vacancy:"Job"};
const TYPE_ORDER = {event:0, club:1, course:2, vacancy:3};
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

let KEY = "", ROWS = [], GROUP = "", busy = false;

const store = {
  get(){ try { return sessionStorage.getItem("qh-admin") || ""; } catch(e) { return ""; } },
  set(v){ try { v ? sessionStorage.setItem("qh-admin", v) : sessionStorage.removeItem("qh-admin"); } catch(e) {} }
};

async function api(body){
  const r = await fetch(URL_, {method:"POST", body: JSON.stringify(Object.assign({key: KEY}, body))});
  return r.json();
}

/* ---------- Sign in ---------- */
function showLogin(msg){
  $("#login").hidden = false; $("#dash").hidden = true; $("#actions").hidden = true;
  $("#loginErr").textContent = msg || "";
  $("#setupNote").hidden = !!URL_;
  $("#loginBtn").disabled = !URL_;
}
$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  KEY = e.target.elements.key.value;
  await load(true);
});
$("#logoutBtn").addEventListener("click", () => { KEY = ""; store.set(""); ROWS = []; $("#loginForm").reset(); showLogin(); });
$("#refreshBtn").addEventListener("click", () => load());

async function load(fromLogin){
  if (busy || !URL_ || !KEY) return;
  busy = true;
  const btn = fromLogin ? $("#loginBtn") : $("#refreshBtn"), old = btn.textContent;
  btn.disabled = true; btn.textContent = "Loading…";
  try {
    const res = await api({action:"list"});
    if (!res.ok) {
      store.set("");
      showLogin(res.error === "no-password"
        ? "No admin password is set yet. Set ADMIN_PASSWORD in the Apps Script, then deploy a new version."
        : "Wrong password.");
      return;
    }
    store.set(KEY);
    ROWS = res.rows.reverse();                 // newest first
    $("#login").hidden = true; $("#dash").hidden = false; $("#actions").hidden = false;
    $("#updated").textContent = "Updated " + new Date().toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"});
    render();
  } catch (err) {
    if (fromLogin) showLogin("Couldn’t reach the registration backend. Check your internet connection and the web-app URL.");
    else $("#updated").textContent = "Couldn’t refresh. Check your connection.";
  } finally {
    busy = false; btn.disabled = false; btn.textContent = old;
  }
}

/* ---------- Helpers ---------- */
const gkey = r => [r.type, r.item, r.group || (r.type === "course" || r.type === "vacancy" ? "" : r.date)].join("|");
const fmtDate = s => { if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return s || ""; const [y,m,d] = s.split("-").map(Number); return d + " " + MON[m-1] + (y !== new Date().getFullYear() ? " " + y : ""); };
const fmtWhen = iso => { const d = new Date(iso); if (isNaN(d)) return iso || ""; return d.getDate() + " " + MON[d.getMonth()] + ", " + d.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"}); };
const people = r => Math.max(1, Number(r.people) || 1);
const active = r => r.status !== "Cancelled";
function waLink(r){
  const digits = String(r.phone || "").replace(/\D/g, "");
  if (digits.length < 7) return "";
  const what = r.item + (r.group ? " (" + r.group + ")" : "") + (r.date ? ", " + fmtDate(r.date) : "");
  const msg = r.lang === "kk" ? `Сәлеметсіз бе, ${r.name}! Qazaq House-тан жазып отырмыз: «${what}» бойынша тіркелуіңіз туралы.`
    : r.lang === "ru" ? `Здравствуйте, ${r.name}! Пишем из Qazaq House по вашей записи: «${what}».`
    : `Hello ${r.name}! This is Qazaq House, about your registration for ${what}.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

/* ---------- Render ---------- */
function render(){
  // KPIs
  const act = ROWS.filter(active), weekAgo = Date.now() - 7 * 864e5;
  const kpis = [
    [act.length, "active registrations"],
    [ROWS.filter(r => r.status === "New").length, "new, not yet confirmed"],
    [ROWS.filter(r => new Date(r.received) >= weekAgo).length, "received in the last 7 days"],
    [ROWS.filter(r => r.type === "vacancy").length, "job applications"]
  ];
  $("#kpis").innerHTML = kpis.map(([n, l]) => `<div class="kpi"><b>${n}</b><span>${esc(l)}</span></div>`).join("");

  // Groups
  const map = new Map();
  ROWS.forEach(r => {
    const k = gkey(r);
    if (!map.has(k)) map.set(k, {k, type:r.type, item:r.item, sub:r.group || (r.type === "course" || r.type === "vacancy" ? "" : fmtDate(r.date)), date:r.date || "", n:0, ppl:0, fresh:0});
    const g = map.get(k);
    if (active(r)) { g.n++; g.ppl += people(r); }
    if (r.status === "New") g.fresh++;
  });
  const groups = [...map.values()].sort((a, b) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || a.date.localeCompare(b.date) || a.item.localeCompare(b.item) || a.sub.localeCompare(b.sub));
  if (GROUP && !map.has(GROUP)) GROUP = "";
  $("#groups").innerHTML = groups.length ? groups.map(g => `<button class="grp-card" type="button" data-g="${esc(g.k)}" aria-pressed="${GROUP === g.k}">
      <span class="ty">${esc(TYPE_N[g.type] || g.type)}</span>
      <span class="gt">${esc(g.item)}</span>${g.sub ? `<span class="gs">${esc(g.sub)}</span>` : ""}
      <span class="gn"><b>${g.n}</b> sign-up${g.n === 1 ? "" : "s"}${g.ppl !== g.n && g.type === "event" ? ` · ${g.ppl} people` : ""}${g.fresh ? ` · ${g.fresh} new` : ""}</span></button>`).join("")
    : `<div class="empty">No registrations yet. They’ll appear here as soon as someone signs up on the website.</div>`;

  renderList();
}

function filtered(){
  const q = $("#q").value.trim().toLowerCase(), st = $("#statusF").value, ty = $("#typeF").value;
  return ROWS.filter(r => (!GROUP || gkey(r) === GROUP) && (!st || r.status === st) && (!ty || r.type === ty) &&
    (!q || [r.name, r.phone, r.email, r.note, r.team, r.attendee, r.item].join(" ").toLowerCase().includes(q)));
}

function renderList(){
  const rows = filtered();
  $("#count").textContent = rows.length + " of " + ROWS.length + " registration" + (ROWS.length === 1 ? "" : "s") + (GROUP ? " · filtered by event" : "");
  $("#list").innerHTML = rows.map(r => {
    const wa = waLink(r);
    const dets = [
      r.plan && r.plan, r.people && r.type !== "course" && r.type !== "vacancy" && Number(r.people) > 1 && r.people + " people",
      r.team && "Team: " + r.team, r.attendee && "Attending: " + r.attendee, r.lang && r.lang.toUpperCase()
    ].filter(Boolean);
    return `<article class="reg" style="--st:${ST_COLOR[r.status] || "var(--line)"}">
      <div class="who"><b>${esc(r.name)}</b>
        ${wa ? `<a href="${esc(wa)}" target="_blank" rel="noopener">${esc(r.phone)}</a>` : `<small>${esc(r.phone)}</small>`}
        ${r.email ? `<small><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></small>` : ""}
        <small>Received ${esc(fmtWhen(r.received))}</small></div>
      <div class="what"><span class="ty">${esc(TYPE_N[r.type] || r.type)}</span>
        <div class="evn">${esc(r.item)}${r.group ? " · " + esc(r.group) : ""}</div>
        ${r.date ? `<small>${esc(fmtDate(r.date))}${r.time ? ", " + esc(r.time) : ""}</small>` : ""}
        ${dets.length ? `<div class="dets">${dets.map(d => `<span>${esc(d)}</span>`).join("")}</div>` : ""}
        ${r.note ? `<div class="note">${esc(r.note)}</div>` : ""}</div>
      <select data-id="${esc(r.id)}" aria-label="Status for ${esc(r.name)}">
        ${["New","Confirmed","Cancelled"].map(s => `<option${s === r.status ? " selected" : ""}>${s}</option>`).join("")}
      </select></article>`;
  }).join("") || `<div class="empty">Nothing matches these filters.</div>`;
}

/* ---------- Interactions ---------- */
$("#groups").addEventListener("click", e => {
  const b = e.target.closest("[data-g]"); if (!b) return;
  GROUP = GROUP === b.dataset.g ? "" : b.dataset.g;
  document.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.g === GROUP)));
  renderList();
});
["#q", "#statusF", "#typeF"].forEach(s => $(s).addEventListener("input", renderList));

$("#list").addEventListener("change", async e => {
  const sel = e.target.closest("select[data-id]"); if (!sel) return;
  const r = ROWS.find(x => x.id === sel.dataset.id); if (!r) return;
  const prev = r.status; r.status = sel.value; sel.disabled = true;
  try {
    const res = await api({action:"status", id:r.id, status:r.status});
    if (!res.ok) throw new Error(res.error);
  } catch (err) {
    r.status = prev; alert("Couldn’t save the status. Please try again.");
  } finally { render(); }
});

$("#csvBtn").addEventListener("click", () => {
  const cols = [["received","Received"],["status","Status"],["type","Type"],["item","Event / class"],["group","Group"],["plan","Plan"],["date","Date"],["time","Time"],
    ["name","Name"],["phone","WhatsApp"],["email","Email"],["people","People"],["team","Team"],["attendee","Attending"],["note","Note"],["lang","Language"]];
  const q = v => { const s = String(v == null ? "" : v); return /[",\n;]/.test(s) || /^[=+\-@]/.test(s) ? `"${(/^[=+\-@]/.test(s) ? "'" : "") + s.replace(/"/g, '""')}"` : s; };
  const csv = [cols.map(c => c[1]).join(",")].concat(filtered().map(r => cols.map(c => q(c[0] === "received" ? fmtWhen(r.received) : r[c[0]])).join(","))).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + csv], {type:"text/csv;charset=utf-8"}));
  a.download = "qazaq-house-registrations-" + new Date().toISOString().slice(0, 10) + ".csv";
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

/* ---------- Start ---------- */
KEY = store.get();
if (KEY && URL_) load(true); else showLogin();
