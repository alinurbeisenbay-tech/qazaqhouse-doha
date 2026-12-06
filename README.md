# Qazaq House Doha website

A static website for Qazaq House Doha, hosted free on GitHub Pages. It works in Kazakh, Russian and English.

- **Coming up:** the next 3 events, shown as cards with their posters
- **Classes:** Arabic, Kazakh and Maths, with weekly timetables
- **Clubs:** Shanyraq Speaking Club, Women's Reading Club and Quiz Latte
- **Event calendar:** upcoming events and club meetings, with category filters
- **Join our team:** open vacancies, also announced in a strip at the top of every page
- **Online registration** for every event, class and club, and job applications too. Sign-ups go to one Google Sheet and appear on a password-protected admin page.

## Updating content

All content is in **`assets/js/data.js`**: events, clubs, classes, contacts and texts. You can edit it right on github.com: open the file, click the pencil, change it, and click **Commit changes**. The site updates in about a minute.

- **Add an event:** copy an existing line in `events` and change the date, title and other fields.
- **Add a poster:** upload the image to `assets/img/posters/`, then set `poster:"assets/img/posters/your-file.jpg"`. Portrait 4:5 images look best.
- **Club dates:** use `every:{weeks:2, from:"2026-12-14"}` for every two weeks, `rule:{nth:[1], weekday:0}` for the 1st Sunday of each month, or list exact dates with `dates:["2026-12-10"]`.
- **Club times:** set `start:"19:00", end:"21:00"`.
- **Class prices:** `prices:[{amount:600, per:"month", label:{…}}]`. If there's more than one, the sign-up form asks which one. Put discounts in `priceNote`.
- **Event prices:** `price: 50` shows "50 QAR", `price: 0` shows "Free", and `price: null` shows nothing.
- **Vacancies:** add or delete entries in `vacancies`. When the list is empty, the strip at the top and the section both disappear.

## Registrations and the admin page

Every sign-up from the website (events, classes, clubs and job applications) is saved in **one Google Sheet**. You see and manage them on the private admin page:

**https://alinurbeisenbay-tech.github.io/qazaqhouse-doha/admin.html**

The admin page shows:
- totals, plus the number of sign-ups and people for each event and class
- every registration, with a WhatsApp link that opens a chat with that person in their language
- a status you can set for each one (New, Confirmed or Cancelled), which is saved to the sheet
- search, filters, and an Export CSV button
- a **Messages** tab with the questions, suggestions and reviews people send from the "Questions and feedback" section (status: New, Answered or Archived; reviews show their star rating)

### One-time setup (~5 minutes)

Do this in the **Qazaq House Google account**, so the data belongs to the organization rather than to one person.

1. Create a new Google Sheet, for example "Qazaq House registrations". You only ever need this one.
2. Open **Extensions → Apps Script**. Delete what's there, paste in everything from [`apps-script/Code.gs`](apps-script/Code.gs), and choose a password on the line `const ADMIN_PASSWORD = "";` (8 or more characters). Click **Save**.
   - Optional: to also get an email for every sign-up, fill in `NOTIFY_EMAIL`.
3. Click **Deploy → New deployment**, pick the type **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, allow the permissions Google asks for, and copy the **Web app URL** (it ends in `/exec`).
5. Paste that URL into `registrationUrl: "…"` in `assets/js/data.js`.

Until `registrationUrl` is set, the form sends registrations through WhatsApp instead.

### Changing the script later

If you edit the code in Apps Script, click **Save**, then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. This keeps the same web-app URL, so the website doesn't need changing. Keep your password line as it is.

> If you change `Code.gs` later (for example the password), go to **Deploy → Manage deployments → Edit → Version: New version → Deploy**. That keeps the same URL.

## Publishing on GitHub Pages

1. Create a new public repository on github.com, for example `qazaqhouse-doha`.
2. Push this folder to it:
   ```bash
   git remote add origin https://github.com/<your-account>/qazaqhouse-doha.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
4. The site goes live at `https://<your-account>.github.io/qazaqhouse-doha/`. Custom domains can be added on the same page.

## Files

```
index.html               page structure
assets/css/style.css     design (colors are at the top under :root)
assets/js/data.js        ← all content: edit this one
assets/js/app.js         site logic and interface text in the 3 languages
assets/img/              logo, favicon, event posters
admin.html               private admin page for registrations
assets/js/admin.js       admin page logic
apps-script/Code.gs      Google Sheet backend for registrations and the admin page
```
