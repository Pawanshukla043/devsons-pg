# Setup & Deployment Guide (Vercel + Google Apps Script)

Follow these steps to deploy **Dev Son's PG** on Vercel and connect the booking form to Google Sheets and Gmail.

---

## 1. Set Up Google Apps Script (Sheet + Email)

1. Sign in to [Google Apps Script](https://script.google.com/) using **`ps0871249@gmail.com`**.
2. Click **New project**.
3. Rename the default `Code.gs` and paste the contents of `google-apps-script/Code.gs`.
4. Click **+** next to **Files** → **Script**, name it `EmailService`, and paste the contents of `google-apps-script/EmailService.gs`.
5. Verify that `SPREADSHEET_ID` in `Code.gs` matches your Google Sheet:
   `1MizBhT-1WjCZGrvHdIR1S4SqKEuEwd4l3ZG0O15AAwA`
6. Click **Deploy** → **New deployment**.
   - **Select type**: Web app
   - **Execute as**: `Me (ps0871249@gmail.com)`
   - **Who has access**: `Anyone`
7. Click **Deploy**, authorize the permissions when prompted, and copy the **Web app URL**.
8. Open `script.js` and replace:
   ```js
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL';
   ```
   with your copied Web app URL.

---

## 2. Deploy on Vercel

### Option A: Using GitHub + Vercel Dashboard (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com/) and click **Add New → Project**.
3. Import your `devsons-pg` GitHub repository.
4. Keep the default settings:
   - **Framework Preset**: `Other`
   - **Root Directory**: `./`
   - **Build Command**: *(leave empty)*
   - **Output Directory**: *(leave empty)*
5. Click **Deploy**.

### Option B: Using Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts to link and deploy to production (`vercel --prod`).

---

## 3. Update Domain & Submit to Search Engines

1. Once deployed, copy your Vercel URL (or custom domain) and replace `https://devsons-pg.example.com/` in:
   - `index.html` (`canonical`, `og:url`, and JSON-LD `url`)
   - `robots.txt` (`Sitemap:` URL)
   - `sitemap.xml` (`<loc>` URL)
2. Submit your `sitemap.xml` in **Google Search Console** and **Bing Webmaster Tools** so your site is indexed quickly for Google Search, Google AI Overviews, and ChatGPT Search.
