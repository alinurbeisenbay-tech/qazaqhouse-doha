/**
 * Qazaq House Doha — registrations backend.
 *
 * ONE Google Sheet holds every registration (events, classes, clubs, jobs)
 * and every question, suggestion and review sent from the website.
 * You read and manage them on the website's admin page: /admin.html
 *
 * Setup (once):
 *  1. In the Qazaq House Google account, create a Google Sheet.
 *  2. Extensions → Apps Script → paste this whole file → set ADMIN_PASSWORD below → Save.
 *  3. Deploy → New deployment → Web app. Execute as: Me. Who has access: Anyone. → Deploy.
 *  4. Copy the Web app URL into SITE.registrationUrl in assets/js/data.js.
 */

// Password for the admin page. Use 8+ characters. Don't share it publicly.
const ADMIN_PASSWORD = "";

// Optional: also get an email for every new registration. Leave "" to turn off.
const NOTIFY_EMAIL = "";

const TAB = "Registrations";
const COLUMNS = ["ID", "Received", "Status", "Type", "Event / class", "Group", "Plan", "Date", "Time",
                 "Name", "WhatsApp", "Email", "People", "Team", "Attending", "Note", "Language", "Rating"];
const KEYS    = ["id", "received", "status", "type", "item", "group", "plan", "date", "time",
                 "name", "phone", "email", "people", "team", "attendee", "note", "lang", "rating"];
// Registrations use New / Confirmed / Cancelled; messages use New / Answered / Archived.
const STATUSES = ["New", "Confirmed", "Cancelled", "Answered", "Archived"];

function doPost(e) {
  let body = null;
  try {
    if (e && e.postData && e.postData.type !== "application/x-www-form-urlencoded") body = JSON.parse(e.postData.contents);
  } catch (err) { /* not JSON: a registration */ }
  if (body && body.action) return admin(body);
  return register((e && e.parameter) || {});
}

function doGet() {
  return json({ ok: true, service: "Qazaq House registrations" });
}

/* ---------- Public: new registration or message from the website ---------- */
function register(p) {
  if (p.website) return json({ ok: true });                     // spam trap
  const message = p.type === "feedback";                        // question, suggestion or review
  if (message ? !p.note : (!p.name || !p.phone)) return json({ ok: false, error: "missing" });

  // appendRow adds the row in one safe step, so two people registering at the same moment
  // never overwrite each other, and one slow request can't block everyone else (no lock).
  {
    const sh = sheet();
    const row = KEYS.map(k =>
      k === "id" ? Utilities.getUuid().slice(0, 8) :
      k === "received" ? new Date() :
      k === "status" ? "New" : clean(p[k], k === "note" ? 2000 : 500));
    sh.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL,
        message ? "New " + String(p.item || "message").toLowerCase() + ": " + String(p.note).slice(0, 60)
                : "New registration: " + (p.item || "") + (p.group ? " · " + p.group : "") + (p.date ? " (" + p.date + ")" : ""),
        COLUMNS.map((c, i) => c + ": " + (row[i] || "—")).join("\n"));
    }
    return json({ ok: true });
  }
}

/* ---------- Private: admin page ---------- */
function admin(b) {
  if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 8) return json({ ok: false, error: "no-password" });
  if (String(b.key || "") !== ADMIN_PASSWORD) { Utilities.sleep(1500); return json({ ok: false, error: "wrong-password" }); }

  const sh = sheet();
  if (b.action === "list") {
    const last = sh.getLastRow();
    if (last < 2) return json({ ok: true, rows: [] });
    const tz = Session.getScriptTimeZone();
    const rows = sh.getRange(2, 1, last - 1, KEYS.length).getValues().map(r => {
      const o = {};
      KEYS.forEach((k, i) => {
        let v = r[i];
        if (v instanceof Date) v = k === "received" ? v.toISOString() : Utilities.formatDate(v, tz, "yyyy-MM-dd");
        o[k] = String(v == null ? "" : v).replace(/^'/, "");
      });
      return o;
    });
    return json({ ok: true, rows: rows });
  }
  if (b.action === "status") {
    if (STATUSES.indexOf(b.status) < 0) return json({ ok: false, error: "bad-status" });
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues();
    for (let i = 1; i < ids.length; i++) {
      if (String(ids[i][0]) === String(b.id)) {
        sh.getRange(i + 1, KEYS.indexOf("status") + 1).setValue(b.status);
        return json({ ok: true });
      }
    }
    return json({ ok: false, error: "not-found" });
  }
  return json({ ok: false, error: "unknown-action" });
}

/* ---------- Helpers ---------- */
function sheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(TAB);
  if (!sh) {
    sh = ss.insertSheet(TAB, 0);
    sh.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS])
      .setFontWeight("bold").setBackground("#12449A").setFontColor("#FFFFFF");
    sh.setFrozenRows(1);
    sh.getRange("A:R").setNumberFormat("@");                 // keep everything as plain text…
    sh.getRange("B:B").setNumberFormat("yyyy-mm-dd hh:mm");  // …except the time received
  } else if (sh.getLastColumn() < COLUMNS.length) {            // sheet made by an older version: add new columns
    const from = sh.getLastColumn() + 1, n = COLUMNS.length - from + 1;
    sh.getRange(1, from, 1, n).setValues([COLUMNS.slice(from - 1)])
      .setFontWeight("bold").setBackground("#12449A").setFontColor("#FFFFFF");
    sh.getRange(1, from, sh.getMaxRows(), n).setNumberFormat("@");
  }
  return sh;
}

// Plain text only (stops "=…" or "+974…" turning into formulas)
function clean(v, max) {
  const s = String(v == null ? "" : v).slice(0, max || 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
