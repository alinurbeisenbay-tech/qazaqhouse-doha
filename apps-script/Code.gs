/**
 * Qazaq House Doha — registration receiver.
 * Paste this into Extensions → Apps Script of a Google Sheet, then
 * Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Copy the web-app URL into SITE.registrationUrl in assets/js/data.js.
 *
 * Every registration is added to the "All registrations" tab, and also
 * to a tab named after the event or class, so each organizer sees their list.
 */

// Optional: get an email for every new registration. Leave "" to turn off.
const NOTIFY_EMAIL = "";

const MAIN_TAB = "All registrations";
const COLUMNS = ["Received", "Type", "Event / class", "Group", "Plan", "Date", "Time",
                 "Name", "WhatsApp", "Email", "People", "Team", "Attending", "Note", "Language"];
const KEYS    = [null, "type", "item", "group", "plan", "date", "time",
                 "name", "phone", "email", "people", "team", "attendee", "note", "lang"];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return json({ ok: true });              // spam trap
  if (!p.name || !p.phone) return json({ ok: false, error: "missing" });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const row = KEYS.map(k => k ? clean(p[k]) : new Date());

    append(ss, MAIN_TAB, row);
    const tab = tabName(p);
    if (tab) append(ss, tab, row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL,
        "New registration: " + (p.item || "") + (p.date ? " (" + p.date + ")" : ""),
        COLUMNS.slice(1).map((c, i) => c + ": " + (row[i + 1] || "—")).join("\n"));
    }
    return json({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: "Qazaq House registrations" });
}

function append(ss, name, row) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(COLUMNS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold").setBackground("#12449A").setFontColor("#FFFFFF");
  }
  sh.appendRow(row);
}

// "CS2 tournament · 2026-12-12", "Maths · Year 5", "Arabic"
function tabName(p) {
  let n = String(p.item || "").trim();
  if (!n) return "";
  if (p.type === "vacancy") return ("Job · " + n).replace(/[\[\]\*\?\/\\:]/g, " ").slice(0, 90);
  if (p.group) n += " · " + p.group;
  else if (p.type !== "course" && p.date) n += " · " + p.date;
  return n.replace(/[\[\]\*\?\/\\:]/g, " ").slice(0, 90);
}

// Keep text as plain text (stops "=…" or "+974…" turning into formulas)
function clean(v) {
  const s = String(v == null ? "" : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
