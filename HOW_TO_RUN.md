# Khushboo Pathology — How to Run & Use

A modern, editorial diagnostic laboratory website built with **React 19 + TypeScript + Vite**, featuring custom clinical photography, wave-framed sections, WhatsApp appointment booking, light/dark theme support, and SEO structured data.

---

## Credits

**Designed & Developed by [Abikram Mondal](https://abikrammondal.com)**  
GitHub: [@abikrammondal](https://github.com/abikrammondal)

---

## Prerequisites

- **Node.js** `18+` (includes `npm`)
- **Python** `3.10+` *(only if using the included `push_to_github.py` helper)*
- **Git** *(for version control / GitHub push)*

---

## Running Locally

```powershell
# 1. Install dependencies
npm ci

# 2. Start the local development server (hot reload)
npm run dev

# 3. Lint & type-check + build for production
npm run lint
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Project Structure & Customization

| What to update | Where to edit |
|---|---|
| Phone, WhatsApp number, email, address, opening hours | `src/data/site.ts` |
| Diagnostic tests & time slots | `src/data/services.ts` |
| Top announcement ticker offers | `src/data/offers.ts` |
| Home page sections, testimonials & quick booking | `src/pages/Home.tsx` |
| Images (`hero-doctor.jpg`, `service-*.jpg`, `about-lab.jpg`, `lab-reception.jpg`) | `public/images/` |
| Brand logos & favicons | `public/logo.png`, `public/icon-192.png`, `public/icon-512.png` |
| SEO meta & JSON-LD schema | `index.html` & `src/components/Seo.tsx` |

---

## How WhatsApp Booking Works

Both the **Home page quick-booking card** and the **`/book-appointment` page** validate the patient's name, selected test/service, preferred date, and time slot, then open `https://wa.me/918100904807` with a pre-filled booking message. No backend or database is required.

---

## Deploying to Netlify

The repo includes `netlify.toml` (`npm run build` -> `dist/`).

```powershell
# Deploy directly to production using Netlify CLI
netlify deploy --prod --dir=dist
```

Or connect your GitHub repository in the Netlify dashboard for automatic deploys on every `git push`.

---

## Pushing to GitHub (Zero-Interaction Disposable Script)

Use the included `push_to_github.py` script (works for this project or any folder):

```powershell
# Interactive or CLI-driven (creates the repo if needed, commits, and pushes)
python push_to_github.py --owner abikrammondal --repo khushboo-pathology-website --dispose
```

Or set `$env:GITHUB_TOKEN` first for completely non-interactive execution.
