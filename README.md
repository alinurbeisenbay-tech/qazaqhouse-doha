# Qazaq House Doha website

A static website for Qazaq House Doha, hosted free on GitHub Pages. It works in Kazakh, Russian and English.

- **Coming up:** the next 3 events, shown as cards with their posters
- **Classes:** Arabic, Kazakh and Maths, with weekly timetables
- **Clubs:** Shanyraq Speaking Club, Women's Reading Club and Quiz Latte
- **Event calendar:** the whole year plan, with category filters
- **Online registration** for every event, class and club. Sign-ups go to a Google Sheet.

## Updating content

All content is in **`assets/js/data.js`**: events, clubs, classes, contacts and texts. You can edit it right on github.com: open the file, click the pencil, change it, and click **Commit changes**. The site updates in about a minute.

- **Add an event:** copy an existing line in `events` and change the date, title and other fields.
- **Add a poster:** upload the image to `assets/img/posters/`, then set `poster:"assets/img/posters/your-file.jpg"`. Portrait 4:5 images look best.
- **Quiz Latte dates:** fill in `dates:["2026-12-10","2026-12-24"]`. You can also use a rule like `rule:{nth:[2,4], weekday:4}`, which means the 2nd and 4th Thursday.
- **Club times:** set `start:"19:00", end:"21:00"`.
- **Prices:** `price: 50` shows "50 QAR", `price: 0` shows "Free", and `price: null` shows "Price on request" for classes and nothing for events.

## Registrations → Google Sheet (one-time setup, ~5 minutes)

1. Create a new Google Sheet, for example "Qazaq House registrations".
2. Open **Extensions → Apps Script**. Delete what's there, paste in everything from [`apps-script/Code.gs`](apps-script/Code.gs), and save.
   - Optional: to get an email for every sign-up, set `NOTIFY_EMAIL` to your email address.
3. Click **Deploy → New deployment**, pick the type **Web app**, and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, allow the permissions it asks for, and copy the **Web app URL** (it ends in `/exec`).
5. In `assets/js/data.js`, paste the URL into `registrationUrl: "https://script.google.com/macros/s/…/exec"` and commit.

Each registration lands in the **All registrations** tab. It's also copied into a tab for its event or class, like "CS2 tournament · 2026-12-12" or "Maths · Year 5".

Until `registrationUrl` is set, the form sends registrations through WhatsApp, the way the old site did.

> If you change `Code.gs` later, go to **Deploy → Manage deployments → Edit → Version: New version**. That keeps the same URL.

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
apps-script/Code.gs      Google Sheet receiver for registrations
```
