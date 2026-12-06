# DoctorNet India — Official Website

Accessible Healthcare for the Underserved · 100% Volunteer-Run NGO (Est. 2017, Coimbatore)

## Live Deployment Endpoint

Every push to `main` automatically validates the site and deploys it to **GitHub Pages** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

- **Live Base Endpoint:** `https://janani-venugopal.github.io/doctor-net-repo/`
- **Pages:**
  - `/` — Home
  - `/about.html` — About Us, Leadership & 30+ Volunteers
  - `/work.html` — Five Pillars of Care & Interactive 25+ District Map
  - `/impact.html` — Annual Reports (2017–2026), Monthly Newsletters, Press & Schemes
  - `/appeals.html` — Verified Active Appeals & Transparent Giving Calculator
  - `/contact.html` — Contact, Tamil Toggle & Quick Connect Composer
  - `/update.html` — Volunteer Update Studio (Zero-Code Preview & Sheet Row Helper)

### One-Time GitHub Pages Setup

To activate the live endpoint on GitHub:

1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
4. The workflow job summary and the **github-pages** deployment card will display your live endpoint URL.

---

## Project Folder Structure

```text
doctor-net-repo/
├── .github/workflows/
│   └── deploy.yml                  # CI/CD: validates site & deploys to GitHub Pages
├── assets/
│   ├── favicon.svg                 # Brand emblem favicon
│   └── images/                     # Optimized community & outreach photography
├── css/
│   ├── main.css                    # Single stylesheet entrypoint
│   ├── tokens.css                  # Design tokens (colors, typography, spacing, shadows)
│   ├── base.css                    # Reset, accessibility (:focus-visible, reduced-motion), typography
│   ├── layout.css                  # Urgent ribbon, sticky header, mobile drawer, footer, page heroes
│   ├── components.css              # Buttons, pills, cards, modals, toast, CTA strip, 404 state
│   ├── pages.css                   # Section styles across Home, About, Work, Impact, Appeals, Contact
│   ├── responsive.css              # Tablet & mobile breakpoints
│   └── studio.css                  # Volunteer Update Studio styles
├── js/
│   ├── config.js                   # Google Sheets / AppSheet live CSV sync URLs (single config file)
│   ├── data.js                     # Structured content store (programs, 25 districts, reports, volunteers)
│   ├── utils.js                    # Shared escaping, formatting, YouTube/Canva & CSV helpers
│   ├── chrome.js                   # Shared header, urgent ribbon, footer & modal markup
│   ├── app.js                      # Interactive page logic & live AppSheet sync
│   └── studio.js                   # Volunteer Update Studio form & Google Sheet TSV exporter
├── data/
│   └── appsheet-template/          # Pre-filled CSV templates for Google Sheets + AppSheet CMS
├── docs/
│   └── APPSHEET_SETUP.md           # 5-minute guide to connect Google Sheets & AppSheet
├── scripts/
│   └── validate-site.mjs           # Automated HTML, CSS, JS, asset & link validator
├── .nojekyll                       # Disables Jekyll processing on GitHub Pages
├── index.html                      # Home page
├── about.html                      # About Us & Volunteers
├── work.html                       # Our Work & Interactive Map
├── impact.html                     # Impact, Newsletters & Press
├── appeals.html                    # Urgent Appeals & Donate
├── contact.html                    # Contact & Collaborate
├── update.html                     # Volunteer Update Studio
└── 404.html                        # Branded 404 Not Found page
```

---

## Live Content Sync (Google Sheets + AppSheet)

Update all 6 live CSV URLs in one single file: [`js/config.js`](js/config.js).
See [`docs/APPSHEET_SETUP.md`](docs/APPSHEET_SETUP.md) for the complete 5-minute volunteer setup guide.

## Local Validation

If you have Node.js 20+ installed locally, run the same check used in GitHub Actions:

```bash
node scripts/validate-site.mjs
```
