# Bagh-e-Gul Apothecary — Unified MERN & Vercel White-Label Botanical Showcase

A single-repository, Vercel Free Tier (Hobby) optimized **React 18 + Vite + Express + MongoDB** bilingual (`EN` / `IT`) editorial botanical skincare & apothecary storefront template with Three.js cylindrical jar labels, GSAP + Lenis motion choreography, PKR pricing helpers, and a built-in Admin CMS:

- **Single-command local dev**: Vite mounts the Express `/api` directly so frontend and backend run together on port `5173`.
- **Single Serverless Function on Vercel**: `api/index.js` runs on Node.js Fluid Compute (1 of 12 Hobby functions used), with static asset caching and code-split React chunks.
- **30-Minute White-Label Onboarding**: Brand identity, legal entity, offices, social links, storage prefixes, SEO defaults, and theme tokens are centralized in `shared/brandTemplate.js`.
- **Discrete Admin CMS (`/admin`)**: Control all bilingual text, images (URL or client-compressed upload), products, PKR prices, hospitality miniatures, page sections, and live brand colors using `ADMIN_LOGIN_KEY`.

---

## Project Structure

```text
.
├── .env                         # Local config (ignored by git — never commit)
├── .env.example                 # Environment variable template
├── .gitignore
├── index.html                   # Safe-area viewport, favicon & Google Fonts (synced via vite.config.js)
├── package.json                 # Unified single-project scripts & deps
├── vercel.json                  # Fluid Compute, SPA + /api rewrites, 1yr asset cache
├── vite.config.js               # Vite + HTML meta transform + unified Express middleware + manualChunks
├── shared/
│   └── brandTemplate.js         # Single-source brand config & storage/sync key prefixes
├── api/
│   ├── index.js                 # Single Vercel Serverless Function entry
│   └── _lib/
│       ├── app.js               # Express app (helmet, cors, compression, rate-limit)
│       ├── db.js                # Serverless cached Mongoose + local-json / memory-fallback store
│       ├── seed.js              # Idempotent MongoDB seeder
│       ├── data/seedData.js     # Full bilingual EN/IT Lahori botanical apothecary seed data
│       ├── models/              # Product, MonoPackItem, PageContent, SiteConfig
│       ├── routes/
│       │   ├── publicApi.js     # Public read API + @vercel/functions metrics
│       │   └── adminApi.js      # Protected Admin CMS CRUD + image upload
│       └── utils/
│           ├── auth.js          # Constant-time key check + HMAC stateless cookies (strict prod env check)
│           └── localize.js
├── public/
│   ├── favicon.svg              # Botanical archway browser icon
│   └── assets/                  # Static SVGs (jar base, cylindrical wraps, footer marks, badges)
└── src/
    ├── App.jsx                  # React.lazy code-split routes (EN, IT, /admin)
    ├── main.jsx
    ├── utils/currency.js        # `formatPKR()` helper (`Intl.NumberFormat('en-PK')`)
    ├── components/              # Header, BrandLogo, FullPageNav, Preloader, JarCanvasLabel, Admin tabs
    ├── context/NavigationContext.jsx
    ├── hooks/                   # useAppHeight, useLenis
    ├── pages/                   # Home, Pantry (Apothecary), ProductDetail, Production, Experience, About, Contacts, Privacy, AdminPage
    ├── services/api.js          # Public + Admin API clients + <canvas> image compressor
    └── styles/                  # tokens.css & global.css
```

---

## Running Locally (One Terminal)

1. Copy `.env.example` to `.env` and set a strong `ADMIN_LOGIN_KEY` and `ADMIN_SESSION_SECRET`.
2. Install dependencies:
   ```bash
   npm install
   ```
   *(In Windows PowerShell if `npm.ps1` is restricted, use `npm.cmd install`.)*
3. *(Optional)* If you have MongoDB running or a MongoDB Atlas URI in `MONGODB_URI`, seed it once:
   ```bash
   npm run seed
   ```
   *(If `MONGODB_URI` is blank, contains `<...>` placeholders, or is unavailable, the API automatically falls back to `local-json` locally and `memory-fallback` on Vercel using `seedData.js`.)*
4. Start both frontend and `/api` together:
   ```bash
   npm run dev
   ```
5. Open:
   - English: `http://localhost:5173/en`
   - Secondary language: `http://localhost:5173/`

---

## Rapid White-Label Onboarding (<30 Minutes)

1. Edit `shared/brandTemplate.js` (brand name, legal entity, tax ID, Lahore/client offices, email, phone, URLs, storage prefix, and theme colors).
2. Update `api/_lib/data/seedData.js` (or import a client JSON bundle from `/admin` → **Backup & Raw JSON**).
3. Replace client SVG marks (`src/components/BrandLogo.jsx` preserving `viewBox="0 0 151 130"` + 3 `.site-logo-full__*` groups, `public/assets/svg/logotipo.svg`, `simbolo.svg`, `circle-text-*.svg`) and provide `995×1600` (`630:1013`) bottle/jar cutouts + CORS-safe label wrap textures for `JarCanvasLabel`.
4. Set `.env` / Vercel Project Settings (`ADMIN_LOGIN_KEY`, `ADMIN_SESSION_SECRET`, `MONGODB_URI`, optional `BLOB_READ_WRITE_TOKEN`) and deploy.

---

## Discrete Admin Panel (`/admin`)

### How to Access It
1. **Menu Corner**: Open `MENU` and click the subtle `◆` diamond in the bottom-right corner.
2. **Footer Corner**: On any page with a footer, click the subtle `◆` diamond next to the studio credit at the bottom right.
3. **Keyboard Shortcut**: Press `Ctrl + Shift + A` (or `Cmd + Shift + A` on macOS) anywhere on the site.
4. **Direct URL**: Visit `/admin` or `/en/admin`.

### Security & Production Requirements
- In production (`NODE_ENV=production` or `VERCEL=1`), admin login is **disabled** (`503`) unless **both** `ADMIN_LOGIN_KEY` and `ADMIN_SESSION_SECRET` are explicitly set in environment variables.
- Never commit `.env` or `api/_lib/data/.local-cms-store.json`.

---

## Deploying to Vercel Free Tier (Hobby)

1. Push the repository to GitHub (`.env` and `node_modules/` are excluded by `.gitignore`).
2. Import the repository in **Vercel → Add New Project**:
   - Framework Preset: **Vite** (auto-detected from `vercel.json`).
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Add **Environment Variables** in Vercel Project Settings:
   - `ADMIN_LOGIN_KEY`: Strong secret key for Admin CMS login.
   - `ADMIN_SESSION_SECRET`: Long random 32+ character HMAC signing secret.
   - `MONGODB_URI`: *(Recommended)* MongoDB Atlas M0 connection string (auto-seeds on first request if empty).
   - `BLOB_READ_WRITE_TOKEN`: *(Optional)* Public Vercel Blob store token for CDN-hosted Admin uploads.
   - `BLOB_PREFIX`: *(Optional)* Folder prefix inside Vercel Blob (defaults to `bagh-e-gul`).
4. Deploy via Git push or `vercel --prod`.
