# ITC85 Alumni Picnic-2027 — GitHub Pages + Apps Script

## 1. Apps Script (backend)
1. Open your Google Spreadsheet → Extensions → Apps Script.
2. Delete any existing code and paste the content of `code.gs`.
3. Deploy → New deployment → Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the Web App URL (ends with `/exec`).

## 2. HTML form (frontend)
1. Open `index.html`.
2. Find this line near the top of the `<script>`:
   ```js
   const SCRIPT_URL = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
3. Replace the placeholder with your real `/exec` URL.
4. Save the file.

## 3. Host on GitHub Pages
1. Create a new GitHub repository (public).
2. Upload `index.html` (and optionally a logo).
3. Go to Settings → Pages → Source: Deploy from branch → `main` / root.
4. Your form will be live at:
   `https://YOUR_USERNAME.github.io/YOUR_REPO/`

## 4. Embed on Google Sites
1. Open your Google Site → Insert → Embed.
2. Choose **Embed URL**.
3. Paste your GitHub Pages URL.
4. Resize the embed and Publish.

## Notes
- The form calculates the total live.
- Data is written to the **Registrations** sheet.
- A **Dashboard** sheet is created/updated automatically.
- Because of Apps Script CORS limitations the form uses `mode: 'no-cors'`. Submission still works; you just won’t get a detailed response body.
