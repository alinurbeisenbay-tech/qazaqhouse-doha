"use strict";
/* Kazakh Songs Night registration page (livemusic/index.html, qazaqhouse.com/livemusic).
   Event text, price and highlights come from data.js (SITE.events, id "songs-night").
   Registrations go to the same Google Sheet as the rest of the site:
     Name = everyone's names, WhatsApp = their numbers, People = how many, Plan = people × price. */

const EV = SITE.events.find(e => e.id === "songs-night");
const PRICE = EV.price || 0;
const MAX = 6;                                   // most people in one registration

const T = {
  kk: {
    toSite: "Qazaq House сайтына өту", kicker: "Тіркелу ашық", program: "Кеште", goReg: "Тіркелу",
    price: p => `${p} QAR, бір адамға`,
    regTitle: "Тіркелу", regIntro: "Бір минут қана. Орныңызды WhatsApp арқылы растаймыз.",
    personN: n => `${n}-адам`, you: "Сіз", name: "Аты-жөні", phone: "WhatsApp нөмірі", phoneOpt: "WhatsApp нөмірі (міндетті емес)",
    remove: "Өшіру", addPerson: "+ Тағы бір адам қосу", comment: "Ескертпе (міндетті емес)",
    total: (n, sum) => `Барлығы: ${n} адам = ${sum} QAR`,
    submit: "Тіркелу", sending: "Жіберіліп жатыр…", help: "Орныңызды WhatsApp арқылы растаймыз.",
    errName: "Әр адамның аты-жөнін жазыңыз.", errPhone: "WhatsApp нөмірін толық жазыңыз.",
    netErr: "Өтінішіңіз бізге жетпеді. Төмендегі батырманы басып, WhatsApp арқылы жіберіңіз: барлық мәлімет дайын тұр.",
    waSendBtn: "WhatsApp арқылы жіберу",
    slow: "Google баяу жауап беріп тұр, бетті жаппай күте тұрыңыз…",
    stillTrying: "Әлі жіберіп жатырмыз. Күткіңіз келмесе, WhatsApp арқылы жіберіңіз: барлық мәлімет дайын тұр.",
    okTitle: "Сіз тіркелдіңіз!", okText: "Рақмет! Орныңызды растау үшін WhatsApp арқылы жазамыз. Кеште күтеміз!",
    again: "Тағы біреуді тіркеу", askWa: "Сұрақ бар ма? WhatsApp-қа жазыңыз",
    waHello: "Сәлеметсіз бе, Qazaq House! Қазақ әндері кешіне тіркелгім келеді.", waNote: "Ескертпе"
  },
  ru: {
    toSite: "Перейти на сайт Qazaq House", kicker: "Регистрация открыта", program: "На вечере", goReg: "Зарегистрироваться",
    price: p => `${p} QAR с человека`,
    regTitle: "Регистрация", regIntro: "Займёт минуту. Место подтвердим в WhatsApp.",
    personN: n => `Человек ${n}`, you: "Вы", name: "Имя и фамилия", phone: "Номер WhatsApp", phoneOpt: "Номер WhatsApp (необязательно)",
    remove: "Удалить", addPerson: "+ Добавить ещё человека", comment: "Комментарий (необязательно)",
    total: (n, sum) => `Итого: ${n} чел. = ${sum} QAR`,
    submit: "Зарегистрироваться", sending: "Отправляем…", help: "Место подтвердим в WhatsApp.",
    errName: "Напишите имя каждого человека.", errPhone: "Напишите номер WhatsApp полностью.",
    netErr: "Заявка до нас не дошла. Нажмите кнопку ниже и отправьте её в WhatsApp: все данные уже заполнены.",
    waSendBtn: "Отправить в WhatsApp",
    slow: "Google отвечает медленно. Не закрывайте страницу, подождите…",
    stillTrying: "Всё ещё отправляем. Если не хотите ждать, отправьте заявку в WhatsApp: все данные уже заполнены.",
    okTitle: "Вы зарегистрированы!", okText: "Спасибо! Напишем вам в WhatsApp, чтобы подтвердить место. Ждём вас на вечере!",
    again: "Зарегистрировать ещё кого-то", askWa: "Есть вопрос? Напишите в WhatsApp",
    waHello: "Здравствуйте, Qazaq House! Хочу зарегистрироваться на вечер казахских песен.", waNote: "Комментарий"
  },
  en: {
    toSite: "Go to the Qazaq House website", kicker: "Registration open", program: "On the evening", goReg: "Register",
    price: p => `${p} QAR per person`,
    regTitle: "Register", regIntro: "It takes a minute. We’ll confirm your place on WhatsApp.",
    personN: n => `Person ${n}`, you: "You", name: "Full name", phone: "WhatsApp number", phoneOpt: "WhatsApp number (optional)",
    remove: "Remove", addPerson: "+ Add another person", comment: "Comment (optional)",
    total: (n, sum) => `Total: ${n} ${n === 1 ? "person" : "people"} = ${sum} QAR`,
    submit: "Register", sending: "Sending…", help: "We’ll confirm your place on WhatsApp.",
    errName: "Please write each person’s name.", errPhone: "Please write the full WhatsApp number.",
    netErr: "Your registration didn’t reach us. Tap the button below to send it on WhatsApp: all your details are already filled in.",
    waSendBtn: "Send on WhatsApp",
    slow: "Google is answering slowly. Please keep this page open…",
    stillTrying: "Still sending. If you don’t want to wait, send it on WhatsApp instead: all your details are filled in.",
    okTitle: "You’re registered!", okText: "Thank you! We’ll message you on WhatsApp to confirm your place. See you at the evening!",
    again: "Register someone else", askWa: "Got a question? Message us on WhatsApp",
    waHello: "Hello Qazaq House! I’d like to register for Kazakh Songs Night.", waNote: "Comment"
  }
};
const DAYS = {en:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
  kk:["жексенбі","дүйсенбі","сейсенбі","сәрсенбі","бейсенбі","жұма","сенбі"],
  ru:["воскресенье","понедельник","вторник","среда","четверг","пятница","суббота"]};
const MONTHS = {en:["January","February","March","April","May","June","July","August","September","October","November","December"],
  kk:["қаңтар","ақпан","наурыз","сәуір","мамыр","маусым","шілде","тамыз","қыркүйек","қазан","қараша","желтоқсан"],
  ru:["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"]};

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const digits = s => String(s || "").replace(/\D/g, "");
/* A Qatar number typed without the country code (8 digits) gets +974 */
const normPhone = s => { s = String(s || "").trim(); const d = digits(s); if (!/^(\+|00)/.test(s) && d.length === 8) return "+974" + d; if (/^974\d{8}$/.test(d) && !/^(\+|00)/.test(s)) return "+" + d; return s; };
let LANG = "kk", lastSent = null, busy = false;
const t = k => T[LANG][k] != null ? T[LANG][k] : T.en[k];
const L = v => v && typeof v === "object" && !Array.isArray(v) ? (v[LANG] || v.en || "") : (v || "");
const waUs = text => `https://wa.me/${digits(SITE.whatsapp)}` + (text ? `?text=${encodeURIComponent(text)}` : "");
const form = $("#liveForm");

function pickLang(){
  const q = new URLSearchParams(location.search).get("lang");
  if (T[q]) return q;
  try { const s = localStorage.getItem("qh-lang"); if (T[s]) return s; } catch (e) {}
  const n = (navigator.languages && navigator.languages[0] || navigator.language || "").toLowerCase();
  return n.startsWith("ru") ? "ru" : "kk";
}
function when(){
  const [y, m, d] = EV.date.split("-").map(Number), dt = new Date(y, m - 1, d), day = DAYS[LANG][dt.getDay()];
  const date = LANG === "en" ? `${day}, ${d} ${MONTHS.en[m - 1]} ${y}` : `${d} ${MONTHS[LANG][m - 1]} ${y}, ${day}`;
  return EV.start ? `${date} · ${EV.start}` : date;
}

/* ---------- People ---------- */
function personRow(){
  const el = document.createElement("div");
  el.className = "person";
  el.innerHTML = `<div class="person-h"><b class="pn"></b><button class="rm" type="button"></button></div>
    <div class="two">
      <label><span class="l-name"></span><input name="pname" autocomplete="off" maxlength="120"></label>
      <label><span class="l-phone"></span><input name="pphone" type="tel" inputmode="tel" autocomplete="off" placeholder="+974 5555 5555" maxlength="30"></label>
    </div>`;
  return el;
}
const rows = () => [...document.querySelectorAll("#people .person")];
function labelRows(){
  const list = rows();
  list.forEach((el, i) => {
    el.querySelector(".pn").textContent = list.length === 1 ? t("you") : t("personN")(i + 1);
    el.querySelector(".l-name").textContent = t("name");
    el.querySelector(".l-phone").textContent = i === 0 ? t("phone") : t("phoneOpt");
    const rm = el.querySelector(".rm"); rm.textContent = t("remove"); rm.hidden = i === 0;
  });
  $("#addPerson").hidden = list.length >= MAX;
  total();
}
function total(){ const n = rows().length; $("#total").textContent = t("total")(n, n * PRICE); }

function read(){
  const people = rows().map(el => ({name: el.querySelector("[name=pname]").value.trim(), phone: normPhone(el.querySelector("[name=pphone]").value)}));
  return {people, note: form.elements.note.value.trim()};
}
function check(d){
  if (d.people.some(p => !p.name)) return "errName";
  if (digits(d.people[0].phone).length < 7) return "errPhone";
  if (d.people.some(p => p.phone && digits(p.phone).length < 7)) return "errPhone";
  return "";
}
function payload(d){
  const n = d.people.length, phones = [...new Set(d.people.map(p => p.phone).filter(Boolean))];
  return {type: "event", item: EV.title.en, date: EV.date, time: EV.start || "", group: "",
    name: d.people.map(p => p.name).join(", "), phone: phones.join(", "), email: "", people: String(n), team: "",
    attendee: "", plan: `${n} × ${PRICE} QAR = ${n * PRICE} QAR`, note: d.note, lang: LANG, website: form.elements.website.value};
}
function summary(d){
  const lines = d.people.map(p => p.phone ? `${p.name} · ${p.phone}` : p.name);
  lines.push(t("total")(d.people.length, d.people.length * PRICE));
  if (d.note) lines.push(`${t("waNote")}: ${d.note}`);
  return lines;
}
function showDone(d){ $("#okSummary").innerHTML = summary(d).map(esc).join("<br>"); }

/* Send to the Google Sheet and wait for Google's "saved" reply (tries 3 times).
   Returns true only when the row is really saved, so nobody sees "done" for a lost registration. */
async function saveToSheet(data, onSlow){
  const body = new URLSearchParams(data);
  for (let i = 0; i < 3; i++) {
    if (i && onSlow) onSlow(i + 1);                 // first try failed or timed out: tell the person
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
      const r = await fetch(SITE.registrationUrl, {method: "POST", body, signal: ctl.signal});
      clearTimeout(timer);
      const j = await r.json();
      if (j && j.ok) return true;
      if (j && j.error === "missing") return false;
    } catch (e) { /* network problem or Google error: try again */ }
    await new Promise(res => setTimeout(res, 2000 * (i + 1)));
  }
  return false;
}

/* ---------- Page text ---------- */
function render(){
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  const [head, ...rest] = L(EV.title).split(": ");
  $("#evTitle").textContent = head;
  $("#evSub").textContent = L(EV.subtitle) || rest.join(": ");
  $(".fest-poster img").alt = L(EV.title);
  $("#evWhen").textContent = when();
  $("#evWhere").textContent = L(EV.venue); if (EV.mapsUrl) $("#evWhere").href = EV.mapsUrl;
  $("#evPrice").textContent = t("price")(PRICE);
  $("#evDesc").textContent = L(EV.description);
  $("#evProgram").innerHTML = ((EV.highlights || {})[LANG] || (EV.highlights || {}).en || []).map(p => `<li>${esc(p)}</li>`).join("");
  $("#waUs").href = waUs(); $("#waUs").hidden = !digits(SITE.whatsapp);
  document.title = `${head} · ${when()}`;
  labelRows();
  if (!$("#fDone").hidden && lastSent) showDone(lastSent);
}

/* ---------- Events ---------- */
$("#addPerson").addEventListener("click", () => {
  if (rows().length >= MAX) return;
  const el = personRow(); $("#people").appendChild(el); labelRows(); el.querySelector("input").focus();
});
$("#people").addEventListener("click", e => {
  const rm = e.target.closest(".rm"); if (!rm) return;
  rm.closest(".person").remove(); labelRows();
});
form.addEventListener("input", () => { $("#fErr").textContent = ""; });

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (busy) return;
  const d = read(), err = check(d);
  if (err) { $("#fErr").textContent = t(err); return; }
  const btn = $("#fSubmit"); busy = true; btn.disabled = true; btn.textContent = t("sending");
  const waBtn = () => `<a class="btn wa err-wa" href="${esc(waUs([t("waHello")].concat(summary(d)).join("\n")))}" target="_blank" rel="noopener">${esc(t("waSendBtn"))}</a>`;
  const slowTimer = setTimeout(() => { $("#fErr").textContent = t("slow"); }, 7000);
  try {
    const saved = await saveToSheet(payload(d), n => { $("#fErr").innerHTML = esc(t("stillTrying")) + waBtn(); btn.textContent = `${t("sending")} (${n}/3)`; });
    clearTimeout(slowTimer);
    if (saved) {
      $("#fErr").textContent = "";
      lastSent = d; showDone(d);
      form.hidden = true; $("#fDone").hidden = false;
      $("#reg").scrollIntoView({block: "start"});
    } else {
      $("#fErr").innerHTML = esc(t("netErr")) + waBtn();
    }
  } finally {
    clearTimeout(slowTimer);
    busy = false; btn.disabled = false; btn.textContent = t("submit");
  }
});

$("#again").addEventListener("click", () => {
  form.reset(); $("#people").innerHTML = ""; $("#people").appendChild(personRow());
  $("#fDone").hidden = true; form.hidden = false; labelRows(); $("#reg").scrollIntoView({block: "start"});
});

document.addEventListener("click", e => {
  const b = e.target.closest("[data-lang]"); if (!b) return;
  LANG = b.dataset.lang; try { localStorage.setItem("qh-lang", LANG); } catch (x) {}
  render();
});

$("#people").appendChild(personRow());
LANG = pickLang();
render();
