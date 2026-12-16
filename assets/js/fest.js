"use strict";
/* Qazaq Fest registration page (fest/index.html).
   Event text, prices and the fair note come from data.js (SITE.events, id "qazaq-fest").
   Registrations go to the same Google Sheet as the rest of the site:
     Name = adults' names, WhatsApp = adults' numbers, People = adults + children,
     Attending = children "name (age)", Plan = family size and total, Note = fair goods + comment. */

const EV = SITE.events.find(e => e.id === "qazaq-fest");
const PR = EV.prices || {adult: 0, child: 0};
const CLOSED = !!EV.closed;                  // registration closed: no form at all
const WAIT = !!EV.waitlist;                   // fully booked: waiting list, no payment steps
const PAY = WAIT ? null : (EV.payment || null);
const FREE = PR.freeUnder || 0;              // children younger than this are free
const ageNum = a => a === "<1" ? 0 : Number(a);
const isFree = k => FREE > 0 && k.age !== "" && ageNum(k.age) < FREE;

const T = {
  kk: {
    cl_kicker: "Тіркелу жабылды", cl_regTitle: "Тіркелу жабылды", cl_regIntro: "Qazaq Fest-ке тіркелу аяқталды. Тіркелгендердің бәріне рақмет! Сұрағыңыз болса, WhatsApp-қа жазыңыз.",
    wl_kicker: "Орындар толды · күту тізімі", wl_goReg: "Күту тізіміне жазылу", wl_regTitle: "Күту тізімі",
    wl_regIntro: "Орындар толды. Қазір күту тізіміне жазып жатырмыз. Орын босаса, WhatsApp арқылы хабарлаймыз.",
    wl_submit: "Күту тізіміне жазылу", wl_help: "Әзірге төлемеңіз. Орын босаса, өзіміз жазамыз.",
    wl_okTitle: "Сіз күту тізіміндесіз!", wl_okText: "Рақмет! Орын босаса, WhatsApp арқылы хабарлаймыз. Әзірге ештеңе төлеудің қажеті жоқ.",
    toSite: "Qazaq House сайтына өту", kicker: "Тіркелу ашық", program: "Бағдарламада", fairTitle: "Жәрмеңке",
    prices: (a, c, f) => `Ересектерге ${a} QAR · балаларға ${c} QAR` + (f ? ` · ${f} жасқа дейін тегін` : ""),
    goReg: "Тіркелу", regTitle: "Тіркелу", regIntro: "Бір минут қана. Орныңызды WhatsApp арқылы растаймыз.",
    who: "Кіммен келесіз?", solo: "Жалғыз өзім", family: "Отбасымен",
    adultN: n => `${n}-ересек`, you: "Сіз", name: "Аты-жөні", phone: "WhatsApp нөмірі", phoneOpt: "WhatsApp нөмірі (міндетті емес)",
    remove: "Өшіру", addAdult: "+ Ересек қосу",
    kids: "Балалар", kidsHelp: f => `Әр баланың атын және жасын жазыңыз.${f ? ` ${f} жасқа дейінгі балалар тегін.` : ""} Баласыз келсеңіз, бос қалдырыңыз.`,
    kidName: "Баланың аты", kidAge: "Жасы", under1: "1 жасқа дейін", addKid: "+ Бала қосу",
    sellQ: "Жәрмеңкеге сатуға бірдеңе әкелесіз бе?", sellYes: "Иә, әкелемін", sellNo: "Жоқ", sellWhat: "Не әкелесіз?", sellPh: "Мысалы: бауырсақ, торт, қолдан жасалған әшекейлер",
    comment: "Ескертпе (міндетті емес)",
    total: (a, c, fr, sum) => `Барлығы: ${a} ересек${c ? ` + ${c} бала` : ""}${fr ? ` (${fr} тегін)` : ""} = ${sum} QAR`,
    submit: "Тіркелу", sending: "Жіберіліп жатыр…", help: "Орныңызды WhatsApp арқылы растаймыз.",
    errMode: "Жалғыз келесіз бе, әлде отбасымен бе? Таңдаңыз.", errName: "Әр ересектің аты-жөнін жазыңыз.",
    errPhone: "WhatsApp нөмірін толық жазыңыз.", errKid: "Әр баланың атын және жасын жазыңыз.", errSell: "Жәрмеңкеге не әкелетініңізді жазыңыз.", errSellQ: "Жәрмеңке сұрағына жауап беріңіз: иә немесе жоқ.",
    netErr: "Өтінішіңіз бізге жетпеді. Төмендегі батырманы басып, WhatsApp арқылы жіберіңіз: барлық мәлімет дайын тұр.", waSendBtn: "WhatsApp арқылы жіберу",
    okTitle: "Сіз тіркелдіңіз!", okText: "Рақмет! Енді төмендегідей төлем жасаңыз. Qazaq Fest-те күтеміз!",
    again: "Тағы біреуді тіркеу", askWa: "Сұрақ бар ма? WhatsApp-қа жазыңыз",
    payFact: m => `Төлем: ${m} арқылы, тіркелгеннен кейін`,
    payTitle: (sum, m) => `Төлеу керек: ${sum} QAR (${m})`,
    paySteps: (p, sum) => [`Банк қосымшасында ${p.method} ашып, <b>Corporate Commercial Registration Alias</b> таңдаңыз.`,
      `CR нөмірі: <b>${p.crAlias}</b>`, `Remittance Type: <b>${p.remittanceType}</b>, Purpose: <b>${p.purpose}</b>`,
      `Сомасы: <b>${sum} QAR</b>`, "Төлем скриншотын WhatsApp-қа жіберіңіз. Төлемді көргеннен кейін орныңызды растаймыз."],
    paySend: "Скриншотты WhatsApp-қа жіберу", payMsg: (n, s) => `Сәлеметсіз бе! Qazaq Fest төлемі: ${n}, ${s} QAR. Скриншотты жіберемін.`,
    waHello: "Сәлеметсіз бе, Qazaq House! Qazaq Fest-ке тіркелгім келеді.", waKids: "Балалар", waSell: "Жәрмеңке", waNote: "Ескертпе"
  },
  ru: {
    cl_kicker: "Регистрация закрыта", cl_regTitle: "Регистрация закрыта", cl_regIntro: "Регистрация на Qazaq Fest завершена. Спасибо всем, кто зарегистрировался! Если есть вопрос, напишите нам в WhatsApp.",
    wl_kicker: "Мест нет · лист ожидания", wl_goReg: "Записаться в лист ожидания", wl_regTitle: "Лист ожидания",
    wl_regIntro: "Все места заняты. Сейчас мы записываем в лист ожидания. Если место освободится, напишем вам в WhatsApp.",
    wl_submit: "Записаться в лист ожидания", wl_help: "Пока ничего не оплачивайте. Если место освободится, мы сами напишем.",
    wl_okTitle: "Вы в листе ожидания!", wl_okText: "Спасибо! Если место освободится, напишем вам в WhatsApp. Пока ничего оплачивать не нужно.",
    toSite: "На сайт Qazaq House", kicker: "Открыта регистрация", program: "В программе", fairTitle: "Ярмарка",
    prices: (a, c, f) => `Взрослые ${a} QAR · дети ${c} QAR` + (f ? ` · до ${f} лет бесплатно` : ""),
    goReg: "Зарегистрироваться", regTitle: "Регистрация", regIntro: "Это займёт минуту. Мы подтвердим ваше место в WhatsApp.",
    who: "Как вы придёте?", solo: "Один / одна", family: "С семьёй",
    adultN: n => `Взрослый ${n}`, you: "Вы", name: "Имя и фамилия", phone: "Номер WhatsApp", phoneOpt: "Номер WhatsApp (необязательно)",
    remove: "Удалить", addAdult: "+ Добавить взрослого",
    kids: "Дети", kidsHelp: f => `Укажите имя и возраст каждого ребёнка.${f ? ` Дети до ${f} лет — бесплатно.` : ""} Если придёте без детей, оставьте пустым.`,
    kidName: "Имя ребёнка", kidAge: "Возраст", under1: "до 1 года", addKid: "+ Добавить ребёнка",
    sellQ: "Привезёте что-нибудь на продажу для ярмарки?", sellYes: "Да, привезу", sellNo: "Нет", sellWhat: "Что привезёте?", sellPh: "Например: баурсаки, торт, украшения ручной работы",
    comment: "Комментарий (необязательно)",
    total: (a, c, fr, sum) => `Итого: ${a} взр.${c ? ` + ${c} дет.` : ""}${fr ? ` (${fr} бесплатно)` : ""} = ${sum} QAR`,
    submit: "Отправить заявку", sending: "Отправляем…", help: "Мы подтвердим ваше место в WhatsApp.",
    errMode: "Выберите: придёте один или с семьёй.", errName: "Укажите имя и фамилию каждого взрослого.",
    errPhone: "Укажите номер WhatsApp полностью.", errKid: "Укажите имя и возраст каждого ребёнка.", errSell: "Напишите, что привезёте для ярмарки.", errSellQ: "Ответьте на вопрос про ярмарку: да или нет.",
    netErr: "Заявка до нас не дошла. Нажмите кнопку ниже и отправьте её в WhatsApp: все данные уже заполнены.", waSendBtn: "Отправить в WhatsApp",
    okTitle: "Вы зарегистрированы!", okText: "Спасибо! Теперь оплатите, как описано ниже. Ждём вас на Qazaq Fest!",
    again: "Зарегистрировать ещё кого-то", askWa: "Есть вопрос? Напишите в WhatsApp",
    payFact: m => `Оплата: через ${m}, после регистрации`,
    payTitle: (sum, m) => `К оплате: ${sum} QAR (${m})`,
    paySteps: (p, sum) => [`В банковском приложении откройте ${p.method} и выберите <b>Corporate Commercial Registration Alias</b>.`,
      `Номер CR: <b>${p.crAlias}</b>`, `Remittance Type: <b>${p.remittanceType}</b>, Purpose: <b>${p.purpose}</b>`,
      `Сумма: <b>${sum} QAR</b>`, "Отправьте скриншот оплаты в WhatsApp. Подтвердим ваше место, когда увидим оплату."],
    paySend: "Отправить скриншот в WhatsApp", payMsg: (n, s) => `Здравствуйте! Оплата Qazaq Fest: ${n}, ${s} QAR. Отправляю скриншот.`,
    waHello: "Здравствуйте, Qazaq House! Хочу зарегистрироваться на Qazaq Fest.", waKids: "Дети", waSell: "Ярмарка", waNote: "Комментарий"
  },
  en: {
    cl_kicker: "Registration closed", cl_regTitle: "Registration closed", cl_regIntro: "Registration for Qazaq Fest has closed. Thank you to everyone who signed up! If you have a question, message us on WhatsApp.",
    wl_kicker: "Fully booked · waiting list", wl_goReg: "Join the waiting list", wl_regTitle: "Waiting list",
    wl_regIntro: "We’re fully booked. We’re now taking names for a waiting list. If a place opens up, we’ll message you on WhatsApp.",
    wl_submit: "Join the waiting list", wl_help: "Please don’t pay yet. We’ll contact you if a place opens up.",
    wl_okTitle: "You’re on the waiting list!", wl_okText: "Thank you! If a place opens up, we’ll message you on WhatsApp. No need to pay anything for now.",
    toSite: "Go to the Qazaq House website", kicker: "Registration is open", program: "Programme", fairTitle: "Fair",
    prices: (a, c, f) => `Adults ${a} QAR · kids ${c} QAR` + (f ? ` · under ${f} free` : ""),
    goReg: "Register", regTitle: "Register", regIntro: "It takes a minute. We’ll confirm your place on WhatsApp.",
    who: "Who’s coming?", solo: "Just me", family: "My family",
    adultN: n => `Adult ${n}`, you: "You", name: "Full name", phone: "WhatsApp number", phoneOpt: "WhatsApp number (optional)",
    remove: "Remove", addAdult: "+ Add an adult",
    kids: "Children", kidsHelp: f => `Add each child’s name and age.${f ? ` Children under ${f} are free.` : ""} Coming without children? Leave this empty.`,
    kidName: "Child’s name", kidAge: "Age", under1: "Under 1", addKid: "+ Add a child",
    sellQ: "Will you bring anything to sell at the fair?", sellYes: "Yes, I’ll bring something", sellNo: "No", sellWhat: "What will you bring?", sellPh: "For example: baursaks, cakes, handmade jewellery",
    comment: "Comment (optional)",
    total: (a, c, fr, sum) => `Total: ${a} adult${a === 1 ? "" : "s"}${c ? ` + ${c} child${c === 1 ? "" : "ren"}` : ""}${fr ? ` (${fr} free)` : ""} = ${sum} QAR`,
    submit: "Register", sending: "Sending…", help: "We’ll confirm your place on WhatsApp.",
    errMode: "Choose whether you’re coming alone or with family.", errName: "Add the full name of each adult.",
    errPhone: "Add a full WhatsApp number.", errKid: "Add each child’s name and age.", errSell: "Tell us what you’ll bring for the fair.", errSellQ: "Answer the fair question: yes or no.",
    netErr: "Your registration didn’t reach us. Tap the button below to send it on WhatsApp: all your details are already filled in.", waSendBtn: "Send on WhatsApp",
    okTitle: "You’re registered!", okText: "Thank you! Now please pay as shown below. See you at Qazaq Fest!",
    again: "Register someone else", askWa: "Questions? Message us on WhatsApp",
    payFact: m => `Payment: by ${m}, after you register`,
    payTitle: (sum, m) => `To pay: ${sum} QAR (${m})`,
    paySteps: (p, sum) => [`In your bank app, open ${p.method} and choose <b>Corporate Commercial Registration Alias</b>.`,
      `CR number: <b>${p.crAlias}</b>`, `Remittance Type: <b>${p.remittanceType}</b>, Purpose: <b>${p.purpose}</b>`,
      `Amount: <b>${sum} QAR</b>`, "Send a screenshot of the payment on WhatsApp. We’ll confirm your place once we see it."],
    paySend: "Send the screenshot on WhatsApp", payMsg: (n, s) => `Hello! Qazaq Fest payment: ${n}, ${s} QAR. Sending the screenshot.`,
    waHello: "Hello Qazaq House! I’d like to register for Qazaq Fest.", waKids: "Children", waSell: "Fair", waNote: "Comment"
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
let LANG = "kk";
const t = k => { if (CLOSED && T[LANG]["cl_" + k] != null) return T[LANG]["cl_" + k]; if (WAIT && T[LANG]["wl_" + k] != null) return T[LANG]["wl_" + k]; return T[LANG][k] != null ? T[LANG][k] : T.en[k]; };
const L = v => v && typeof v === "object" ? (v[LANG] || v.en || "") : (v || "");

function pickLang(){
  const q = new URLSearchParams(location.search).get("lang");
  if (T[q]) return q;
  try { const s = localStorage.getItem("qh-lang"); if (T[s]) return s; } catch (e) {}
  const n = (navigator.languages && navigator.languages[0] || navigator.language || "").toLowerCase();
  return n.startsWith("ru") ? "ru" : "kk";
}

function when(){
  const [y, m, d] = EV.date.split("-").map(Number), dt = new Date(y, m - 1, d), day = DAYS[LANG][dt.getDay()];
  const date = LANG === "en" ? `${day}, ${d} ${MONTHS.en[m - 1]}` : `${d} ${MONTHS[LANG][m - 1]}, ${day}`;
  return EV.start ? `${date} · ${EV.start}` : date;
}

/* ---------- People rows ---------- */
const mode = () => ($("#festForm").querySelector("input[name=mode]:checked") || {}).value || "";

function adultRow(){
  const el = document.createElement("div");
  el.className = "person";
  el.innerHTML = `<div class="person-h"><b class="pn"></b><button class="rm" type="button"></button></div>
    <div class="two">
      <label><span class="l-name"></span><input name="aname" autocomplete="off" maxlength="120"></label>
      <label><span class="l-phone"></span><input name="aphone" type="tel" inputmode="tel" autocomplete="off" placeholder="+974 5555 5555" maxlength="30"></label>
    </div>`;
  return el;
}
function kidRow(){
  const el = document.createElement("div");
  el.className = "kid";
  const ages = [`<option value="" class="o-age"></option>`, `<option value="<1" class="o-u1"></option>`]
    .concat(Array.from({length: 17}, (_, i) => `<option value="${i + 1}">${i + 1}</option>`)).join("");
  el.innerHTML = `<label><span class="l-kid"></span><input name="kname" autocomplete="off" maxlength="80"></label>
    <label><span class="l-age"></span><select name="kage">${ages}</select></label>
    <button class="rm x" type="button">×</button>`;
  return el;
}

function labelRows(){
  const solo = mode() === "solo";
  const adults = [...document.querySelectorAll("#adults .person")];
  adults.forEach((el, i) => {
    el.querySelector(".pn").textContent = solo ? t("you") : t("adultN")(i + 1);
    el.querySelector(".l-name").textContent = t("name");
    el.querySelector(".l-phone").textContent = i < 2 ? t("phone") : t("phoneOpt");
    const rm = el.querySelector(".rm");
    rm.textContent = t("remove"); rm.hidden = solo || i === 0;
  });
  document.querySelectorAll("#kids .kid").forEach(el => {
    el.querySelector(".l-kid").textContent = t("kidName");
    el.querySelector(".l-age").textContent = t("kidAge");
    el.querySelector(".o-age").textContent = "—";
    el.querySelector(".o-u1").textContent = t("under1");
    el.querySelector(".rm").setAttribute("aria-label", t("remove"));
  });
  $("#addAdult").hidden = solo || adults.length >= 6;
  $("#kidsBox").hidden = solo;
}

function setMode(m){
  $("#details").hidden = !m;
  const box = $("#adults"), want = m === "family" ? 2 : 1;
  if (m === "solo") { while (box.children.length > 1) box.lastChild.remove(); }
  while (box.children.length < want) box.appendChild(adultRow());
  if (m === "family" && !$("#kids").children.length) $("#kids").appendChild(kidRow());
  labelRows(); total();
}

/* ---------- Reading the form ---------- */
function read(){
  const solo = mode() === "solo";
  const adults = [...document.querySelectorAll("#adults .person")].map(el => ({
    name: el.querySelector("[name=aname]").value.trim(), phone: normPhone(el.querySelector("[name=aphone]").value)}));
  const kids = solo ? [] : [...document.querySelectorAll("#kids .kid")].map(el => ({
    name: el.querySelector("[name=kname]").value.trim(), age: el.querySelector("[name=kage]").value}))
    .filter(k => k.name || k.age);
  const f = $("#festForm").elements;
  const sellAns = (form.querySelector("input[name=sell]:checked") || {}).value || "";
  const sell = sellAns === "yes", goods = sell ? f.goods.value.trim() : "";
  return {solo, adults, kids, sellAns, sell, goods, note: f.note.value.trim()};
}
const freeKids = d => d.kids.filter(isFree).length;
const sum = d => d.adults.length * PR.adult + (d.kids.length - freeKids(d)) * PR.child;

function total(){
  const d = read();
  $("#total").textContent = mode() ? t("total")(d.adults.length, d.kids.length, freeKids(d), sum(d)) : "";
}

function check(d){
  if (!mode()) return "errMode";
  if (d.adults.some(a => !a.name)) return "errName";
  if (d.adults.some((a, i) => (i < 2 || a.phone) && digits(a.phone).length < 7)) return "errPhone";
  if (d.kids.some(k => !k.name || !k.age)) return "errKid";
  if (!d.sellAns) return "errSellQ";
  if (d.sell && !d.goods) return "errSell";
  return "";
}

/* One row in the Google Sheet, in the same columns as the other registrations */
function payload(d){
  const kidsTxt = d.kids.map(k => `${k.name} (${k.age})`).join(", ");
  const plan = (d.solo ? "Individual" : "Family") + ": " + d.adults.length + " adult" + (d.adults.length === 1 ? "" : "s") +
    (d.kids.length ? " + " + d.kids.length + " kid" + (d.kids.length === 1 ? "" : "s") : "") +
    (freeKids(d) ? " (" + freeKids(d) + " under " + FREE + ", free)" : "") + " = " + sum(d) + " QAR";
  return {
    type: "event", item: EV.title.en, date: EV.date, time: EV.start || "", group: WAIT ? "Waiting list" : "",
    name: d.adults.map(a => a.name).join(", "),
    phone: [...new Set(d.adults.map(a => a.phone).filter(Boolean))].join(", "),
    email: "", people: String(d.adults.length + d.kids.length), team: "",
    attendee: kidsTxt, plan,
    note: [d.sell ? "Fair: " + d.goods : "", d.note].filter(Boolean).join("\n"),
    lang: LANG, website: $("#festForm").elements.website.value
  };
}

function summary(d){
  const lines = d.adults.map(a => a.name + (a.phone ? " · " + a.phone : ""));
  if (d.kids.length) lines.push(t("waKids") + ": " + d.kids.map(k => `${k.name} (${k.age === "<1" ? t("under1") : k.age})`).join(", "));
  if (d.sell) lines.push(t("waSell") + ": " + d.goods);
  if (d.note) lines.push(t("waNote") + ": " + d.note);
  lines.push(t("total")(d.adults.length, d.kids.length, freeKids(d), sum(d)));
  return lines;
}
/* Thank-you screen: what they registered, then how to pay the exact amount */
function showDone(d){
  $("#okSummary").innerHTML = summary(d).map(esc).join("<br>");
  $("#payBox").hidden = !PAY;
  if (!PAY) return;
  const s = sum(d), p = {}; Object.keys(PAY).forEach(k => p[k] = esc(PAY[k]));
  $("#payTitle").textContent = t("payTitle")(s, PAY.method);
  $("#paySteps").innerHTML = t("paySteps")(p, s).map(x => `<li>${x}</li>`).join("");
  $("#payWa").href = waUs(t("payMsg")(d.adults.map(a => a.name).join(", "), s));
  $("#payWa").hidden = !digits(SITE.whatsapp);
}
const waUs = text => `https://wa.me/${digits(SITE.whatsapp)}` + (text ? `?text=${encodeURIComponent(text)}` : "");

/* ---------- Page text ---------- */
function render(){
  document.body.classList.toggle("waitlist", WAIT || CLOSED);
  $("#festForm").hidden = CLOSED || !$("#fDone").hidden; $(".fest-jump").hidden = CLOSED;
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = t(el.dataset.i18n); if (typeof v === "string") el.textContent = v; });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === LANG)));
  const [head, ...rest] = L(EV.title).split(": ");
  $("#evTitle").textContent = head; $("#evSub").textContent = rest.join(": ");
  $(".fest-poster img").alt = L(EV.title);
  $("#evWhen").textContent = when();
  $("#evWhere").textContent = L(EV.venue); if (EV.mapsUrl) $("#evWhere").href = EV.mapsUrl;
  $("#evPrice").textContent = t("prices")(PR.adult, PR.child, FREE);
  $("#payFact").hidden = !PAY; if (PAY) $("#evPay").textContent = t("payFact")(PAY.method);
  $("#kidsHelp").textContent = t("kidsHelp")(FREE);
  $("#evProgram").innerHTML = (EV.program || []).map(p => `<li>${esc(L(p))}</li>`).join("");
  $("#evFair").textContent = L(EV.fair); $("#sellHint").textContent = L(EV.fair);
  $("#waUs").href = waUs(); $("#waUs").hidden = !digits(SITE.whatsapp);
  document.title = `${head} · ${when()}`;
  labelRows(); total();
  if (!$("#fDone").hidden && lastSent) showDone(lastSent);
}

/* Send to the Google Sheet and wait for Google's "saved" reply (tries 3 times).
   Returns true only when the row is really saved, so nobody sees "done" for a lost registration. */
async function saveToSheet(data){
  const body = new URLSearchParams(data);
  for (let i = 0; i < 3; i++) {
    try {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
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

/* ---------- Events ---------- */
let lastSent = null, busy = false;
const form = $("#festForm");

form.addEventListener("change", e => {
  if (e.target.name === "mode") setMode(e.target.value);
  if (e.target.name === "sell") { const y = e.target.value === "yes"; $("#sellWhat").hidden = !y; if (y) form.elements.goods.focus(); }
  total();
});
form.addEventListener("input", () => { $("#fErr").textContent = ""; total(); });
$("#addAdult").addEventListener("click", () => { const r = adultRow(); $("#adults").appendChild(r); labelRows(); total(); r.querySelector("input").focus(); });
$("#addKid").addEventListener("click", () => { const r = kidRow(); $("#kids").appendChild(r); labelRows(); total(); r.querySelector("input").focus(); });
form.addEventListener("click", e => {
  const rm = e.target.closest(".rm"); if (!rm) return;
  rm.closest(".person,.kid").remove(); labelRows(); total();
});

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (busy) return;
  const d = read(), err = check(d);
  if (err) { $("#fErr").textContent = t(err); return; }
  const btn = $("#fSubmit"); busy = true; btn.disabled = true; btn.textContent = t("sending");
  try {
    if (await saveToSheet(payload(d))) {
      lastSent = d;
      showDone(d);
      form.hidden = true; $("#fDone").hidden = false;
      $("#reg").scrollIntoView({block: "start"});
    } else {
      const msg = [t("waHello")].concat(summary(d)).join("\n");
      $("#fErr").innerHTML = `${esc(t("netErr"))}<a class="btn wa err-wa" href="${esc(waUs(msg))}" target="_blank" rel="noopener">${esc(t("waSendBtn"))}</a>`;
    }
  } finally {
    busy = false; btn.disabled = false; btn.textContent = t("submit");
  }
});

$("#again").addEventListener("click", () => {
  form.reset(); $("#adults").innerHTML = ""; $("#kids").innerHTML = ""; $("#sellWhat").hidden = true;
  setMode(""); $("#fDone").hidden = true; form.hidden = false; $("#reg").scrollIntoView({block: "start"});
});

document.addEventListener("click", e => {
  const b = e.target.closest("[data-lang]"); if (!b) return;
  LANG = b.dataset.lang; try { localStorage.setItem("qh-lang", LANG); } catch (x) {}
  render();
});

LANG = pickLang();
render();
