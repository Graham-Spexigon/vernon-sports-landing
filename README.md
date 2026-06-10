# Vernon Indoor Sports Project -- Landing Page

A simple lead-gen landing page. Two pages, four forms (each opens in a popup):
court time interest, memberships, sponsorships, and general contact.

## Files

- `index.html` -- home page. Headline + a 7-day x 4-time-block grid. Click a
  slot to open a popup form expressing interest in that time.
- `info.html` -- "More Info" page. Project overview, plus buttons that open
  popup forms for memberships, sponsorships, and contact.
- `styles.css` -- shared styling (light theme, blue/teal gradient accents).
- `script.js` -- shared modal + form-submission helpers.
- `apps-script.gs` -- Google Apps Script code that receives form submissions
  and writes them to a Google Sheet (see below).

## Deploy with GitHub Pages

1. Create a new repo on GitHub (e.g. `vernon-sports-landing`). Public repo
   is fine -- there's nothing confidential on these pages as written.
2. Push these files to the repo root (or to a `docs/` folder, your choice).
3. In the repo: **Settings -> Pages**.
4. Under "Build and deployment", set Source to "Deploy from a branch".
5. Pick the branch (usually `main`) and folder (`/root` or `/docs`).
6. Save. GitHub gives you a URL like:
   `https://<your-username>.github.io/<repo-name>/`
7. Wait a minute or two, then visit the URL to confirm it's live.

To use a custom domain instead, add a `CNAME` file with your domain and
configure DNS per GitHub's docs (Settings -> Pages -> Custom domain).

## Wiring up form submissions (Google Sheets)

All four forms post a small JSON object to one URL. A free Google Apps
Script web app receives it and appends a row to a Google Sheet, on a tab
named for the form (Court Time Requests, Memberships, Sponsorships, Contact).
Each tab gets its header row automatically the first time a submission of
that type comes in.

### 1. Create the Sheet and script

1. Go to [sheets.google.com](https://sheets.google.com) and create a new
   blank spreadsheet. Name it something like "Vernon Sports -- Form
   Submissions".
2. In the Sheet, go to **Extensions -> Apps Script**.
3. Delete any starter code in `Code.gs`, then paste in the contents of
   `apps-script.gs` from this folder.
4. Click the disk icon (or Ctrl/Cmd+S) to save the project. Give it any name.

### 2. Deploy as a web app

1. Click **Deploy -> New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Settings:
   - Description: anything, e.g. "Form intake"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**.
5. Google will ask you to authorize the script (it's writing to your own
   Sheet). Click through the consent screens -- you may see an "unverified
   app" warning since this is your own personal script; click **Advanced ->
   Go to (project name)** to proceed.
6. Copy the **Web app URL** it gives you. It looks like:
   `https://script.google.com/macros/s/AKfycb.../exec`

### 3. Connect the landing page to the script

1. Open `script.js`.
2. Find this line near the top:
   ```js
   const SCRIPT_URL = "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE";
   ```
3. Replace the placeholder with the URL you copied, e.g.:
   ```js
   const SCRIPT_URL = "https://script.google.com/macros/s/AKfycb.../exec";
   ```
4. Save, commit, and push. Submissions will now land in your Sheet.

Until you do this, the site still works -- forms show the "thanks" message,
but nothing is saved anywhere.

### Updating the script later

If you edit `apps-script.gs` (e.g. to add a field), paste the updated code
into the Apps Script editor, then **Deploy -> Manage deployments -> Edit
(pencil icon) -> New version -> Deploy**. The web app URL stays the same.

## Notes

- "Sport City" is an internal name only -- not used anywhere on this site.
- No address or specific location is referenced, per the project's
  confidentiality requirements.
- Pricing is intentionally not shown -- this is an interest-gauging tool,
  not a booking system.
- The grid on the home page collapses to a day picker + time buttons on
  small screens.
