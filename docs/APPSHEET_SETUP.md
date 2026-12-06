# DoctorNet India — AppSheet Live Sync Guide (5-Minute Setup)

This website is built to sync live with a **Google AppSheet** volunteer app backed by a single **Google Sheet**. Volunteers can add monthly **Canva / PDF / Video newsletters**, log **field visits**, update **urgent appeals** (including ₹ collected), add **press features**, update **headline stats**, and manage **volunteers** right from their mobile phone — with **zero code** and **₹0 hosting cost**.

---

## Step 1: Create Your Master Google Sheet (2 minutes)

1. Go to [sheets.new](https://sheets.new) and name the spreadsheet **`DoctorNet India Website CMS`**.
2. Create **6 tabs** and import the pre-filled CSV files from the `data/appsheet-template/` folder (`File → Import → Upload → Insert new sheet(s)`):
   - `Stats` ← `data/appsheet-template/Stats.csv`
   - `Appeals` ← `data/appsheet-template/Appeals.csv`
   - `Newsletters` ← `data/appsheet-template/Newsletters.csv`
   - `FieldVisits` ← `data/appsheet-template/FieldVisits.csv`
   - `Press` ← `data/appsheet-template/Press.csv`
   - `Volunteers` ← `data/appsheet-template/Volunteers.csv`

*(Every CSV is already pre-filled with DoctorNet India's current verified data!)*

---

## Step 2: Turn It Into a Volunteer Mobile App With AppSheet (2 minutes)

1. Inside the Google Sheet, click **`Extensions → AppSheet → Create an app`**.
2. AppSheet automatically builds forms and mobile views for your first tab. In AppSheet's **Data** panel, click **`+ Add Table`** to add the remaining 5 tabs (`Appeals`, `Newsletters`, `FieldVisits`, `Press`, `Volunteers`).
3. Recommended AppSheet column types for a clean volunteer experience:
   - **`ID` columns**: Type `Text`, Initial value `UNIQUEID()` (hidden in forms so volunteers never type IDs).
   - **`Status` columns**: Type `Enum`:
     - `Newsletters`, `FieldVisits`, `Press`: `Published`, `Draft`
     - `Appeals`: `Active`, `Completed`, `Memorial`, `Draft`
     - `Volunteers`: `Active`, `Memorial`, `Inactive`
   - **`Group` (Volunteers)**: Type `Enum` with:
     - `Patient Navigation & Insurance`
     - `Renal Support Group`
     - `Cancer Support Group`
     - `Differently Abled Support`
     - `Field, Tribal & School Outreach`
   - **`CanvaURL`, `PdfURL`, `ArticleURL`**: Type `Url`
   - **`GoalINR`, `CollectedINR`**: Type `Price` (INR ₹)
   - **`Story`, `Summary`, `Blurb`**: Type `LongText`
4. Share the AppSheet app with Aravindan, Abirami, Rajalakshmi, and core volunteers so they can install it on Android / iPhone!

---

## Step 3: Connect the Website to AppSheet's Google Sheet (1 minute)

1. Back in your Google Sheet, click **`File → Share → Publish to web`**.
2. For each of the 6 tabs, select the tab name (e.g. `Newsletters`), change format from *Web page* to **`Comma-separated values (.csv)`**, click **Publish**, and copy the link.
3. Open **`js/config.js`** (the single shared configuration file for all pages) and paste your 6 CSV URLs into `window.DOCTORNET_CONFIG`:

```js
window.DOCTORNET_CONFIG = {
  appSheetCsv: {
    stats:       "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv",
    appeals:     "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv",
    newsletters: "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv",
    fieldVisits: "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv",
    press:       "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv",
    volunteers:  "https://docs.google.com/spreadsheets/d/e/.../pub?gid=...&single=true&output=csv"
  }
};
```

4. Push to `main` — the included GitHub Actions workflow (`.github/workflows/deploy.yml`) validates and deploys the site automatically to **GitHub Pages** for free (₹0/year), and you can also connect a custom domain like `doctornetindia.org`.

---

## Daily Volunteer Workflow (After Setup)

- **Monthly Canva Newsletter:** Design in Canva → *Share → Public view link* → Open AppSheet → **+ Add Newsletter** → paste link → set `Status = Published` → Save! The site automatically embeds it in an interactive Canva reader.
- **Urgent Appeal Update:** Open AppSheet → tap Ms. Jisha → update `CollectedINR` (or flip `Status` from `Active` to `Completed` when done!) → Save! The progress bar, top urgent ribbon, and Past Outcomes drawer update automatically.
- **Draft Safely:** Set `Status = Draft` in AppSheet while writing — it stays invisible on the live website until you switch it to `Published` or `Active`.
