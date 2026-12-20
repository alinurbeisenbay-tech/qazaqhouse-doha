# Qazaq House Doha website: notes for Claude

The site lives at **https://qazaqhouse.com**. It's plain HTML, CSS and JavaScript with no build step, served by GitHub Pages from the `main` branch. A push to `main` goes live in about a minute.

This repo is public, and `.nojekyll` means every file, including this one, is served on the site as it is. Never commit passwords, tokens or anyone's personal details.

## Layout

| Path | What it is |
|---|---|
| `index.html`, `assets/js/app.js`, `assets/css/style.css` | Main page: upcoming events, classes, clubs, calendar, vacancies, feedback form |
| `assets/js/data.js` | **All content**: events, clubs, classes, prices, vacancies, contacts, texts. Most changes happen here. |
| `fest/` + `assets/js/fest.js` | Qazaq Fest page with its own registration form (qazaqhouse.com/fest) |
| `livemusic/` + `assets/js/livemusic.js` | Kazakh Songs Night page with its own registration form (qazaqhouse.com/livemusic) |
| `admin.html`, `assets/js/admin.js`, `assets/css/admin.css` | Password-protected page where the team sees registrations |
| `apps-script/Code.gs` | Copy of the Google Apps Script backend (see below) |
| `assets/img/posters/` | Event posters. Portrait 4:5 looks best. |
| `CNAME` | Custom domain. Don't change or delete it. |

## Content rules

- Every visible text exists in **three languages: `kk`, `ru`, `en`**. Whenever you add or change text, update all three. Kazakh comes first in importance.
- Events go in `SITE.events` in `data.js`. Copy an existing entry and change it. The comments in `data.js` and `README.md` explain the fields (`price`, `poster`, `every`/`rule`/`dates` for clubs, `prices` for classes).
- An event with its own page uses `page:"fest/"`. `closed:true` shows the event with no form. `waitlist:true` takes waiting-list sign-ups.
- Keep texts short and plain. Use the community's own wording when you're given it.

## Cache busting: required when you change JS or CSS

Every HTML page loads its scripts and styles with `?v=YYYYMMDDx` (currently `20261217b`). After changing any `.js` or `.css` file, bump the version in all four pages, or visitors keep the old cached files:

```bash
V=20261220a   # today's date + a letter
sed -i '' -E "s#\?v=[0-9a-z]+\"#?v=$V\"#g" index.html admin.html fest/index.html livemusic/index.html
```

On Linux, use `sed -i` without the `''`.

## Preview locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. Check all three languages and a phone-sized window.

## Registrations backend: be careful

- Forms post to a **Google Apps Script web app**. Its URL is `registrationUrl` in `data.js`. Each submission becomes a row in the team's real Google Sheet, which they use to plan events and count money.
- **Never send test submissions to the real backend.** When testing forms, stub `window.fetch` in the browser. To check the backend is alive without writing a row, use one of these:
  - the hidden spam-trap field: `website=bot` returns `{"ok":true}` and writes nothing;
  - a request without `phone`, which returns `{"ok":false,"error":"missing"}`.
- Only add a real row when the team asks you to.
- Forms treat a registration as saved only when Google answers `{"ok":true}`. They retry 3 times and then offer a WhatsApp fallback. Keep that behaviour if you change a form.
- `apps-script/Code.gs` is only a copy. The live script runs in the Qazaq House Google account, and only the owner can deploy it: paste into the Apps Script editor, then Deploy, Manage deployments, Edit, New version. The repo copy keeps `ADMIN_PASSWORD = ""`. Never put the real password in the repo, and never ask for it or use it.
- You don't have access to the Google Sheet or the admin page data. For questions about registrations, ask the team for a CSV export from the admin page.

## Publishing

1. Pull first, because two people edit this repo: `git pull --rebase`
2. Commit with a message that says what changed for visitors, for example "Songs Night: add parking info in kk/ru/en".
3. `git push`
4. Check the Pages build. It should show `built` with your commit within about a minute:
   ```bash
   gh api repos/alinurbeisenbay-tech/qazaqhouse-doha/pages/builds/latest --jq '.status+" "+.commit[0:7]'
   ```
   If no new build starts after about 60 seconds, trigger one:
   ```bash
   gh api -X POST repos/alinurbeisenbay-tech/qazaqhouse-doha/pages/builds
   ```
5. Open the live page and check the change, including a hard refresh.

For bigger changes, or when someone else is editing at the same time, work on a branch and open a pull request so the owner can review it before it goes live.
