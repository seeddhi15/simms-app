# SIMMS — Smart Inventory Management & Monitoring System

A working starter build of the SIMMS app: Welcome, Login, Sign Up, Dashboard, Products,
Profile, AI Assistant, and Restock Predictor — all wired together and running on mock data,
so you can open it in VS Code and see it working immediately.

## 1. What's inside (tech stack)

| Piece | Tool | Why |
|---|---|---|
| Framework | React 18 | Component-based UI |
| Build tool | Vite | Fast dev server, instant reload |
| Styling | Tailwind CSS | Utility classes, matches your design tokens (navy/teal/grey) |
| Routing | react-router-dom | Moves between screens |
| Charts | Recharts | Stock level & demand forecast charts |
| Icons | lucide-react | All the icons used across screens |

No backend yet — auth and inventory data live in the browser (localStorage / React state)
so the whole app runs standalone. Section 5 explains how to replace this with a real backend.

## 2. Install VS Code + Node.js (one-time setup)

1. Install **VS Code**: https://code.visualstudio.com
2. Install **Node.js LTS**: https://nodejs.org (this gives you `node` and `npm`)
3. Confirm it worked — open a terminal and run:
   ```
   node -v
   npm -v
   ```
   You should see version numbers, not an error.

## 3. Run the app

1. Unzip this project folder somewhere on your computer.
2. Open the folder in VS Code: `File → Open Folder…` → select `simms-app`.
3. Open a terminal inside VS Code: `Terminal → New Terminal`.
4. Install dependencies (only needed once):
   ```
   npm install
   ```
5. Start the dev server:
   ```
   npm run dev
   ```
6. Open the URL it prints (usually `http://localhost:5173`) in your browser.
7. To test the mobile layout, open your browser's DevTools (F12) and toggle the
   device toolbar (phone icon) — the app is mobile-first and reflows for desktop too.

You now have a real, running app. Click "I'm New" to sign up (it's a mock account
stored in your browser), then explore Dashboard, Products, AI Assistant, and Restock.

## 4. Folder guide — what lives where

```
simms-app/
├── index.html              Entry HTML — loads fonts, mounts React
├── package.json            Dependency list + npm scripts (npm run dev/build)
├── tailwind.config.js      Your color tokens (navy/teal/grey) & spacing scale
├── vite.config.js          Dev server config
│
└── src/
    ├── main.jsx             App bootstrap — wraps everything in Router + Contexts
    ├── App.jsx               ALL ROUTES live here (which URL shows which screen)
    ├── index.css             Tailwind imports + small global styles
    │
    ├── context/
    │   ├── AuthContext.jsx       Login/signup/logout logic (mock, localStorage-based)
    │   └── InventoryContext.jsx  Shared product & transaction state
    │
    ├── data/
    │   └── mockData.js       ALL sample data — products, transactions, forecasts.
    │                         Edit this file to change what you see, or eventually
    │                         replace it with real API calls.
    │
    ├── components/            Reusable pieces used across multiple screens
    │   ├── Header.jsx          Top bar with logo + user menu (every logged-in screen)
    │   ├── BottomNav.jsx        Mobile bottom tabs + desktop left sidebar
    │   ├── KPICard.jsx          Small stat card (used on Dashboard)
    │   ├── ProductCard.jsx      Product row (used on Products page)
    │   ├── AlertCard.jsx        Red/yellow alert banner (used on Dashboard)
    │   └── ProductModal.jsx     "View details" popup for a product
    │
    └── pages/                  One file per screen from your spec
        ├── Welcome.jsx          Screen 1
        ├── Login.jsx            Screen 2
        ├── SignUp.jsx           Screen 3
        ├── Dashboard.jsx        Screen 4
        ├── Products.jsx         Screen 5 (includes Add/Edit product form)
        ├── Profile.jsx          Screen 6
        ├── AIAssistant.jsx      Screen 7 (mocked chat logic)
        └── RestockPredictor.jsx Screen 8
```

**Rule of thumb for editing:** if you want to change what a screen *looks like*, edit
the matching file in `src/pages/`. If you want to change *sample data* (add products,
change stock numbers), edit `src/data/mockData.js`. If you want to change something
that appears on multiple screens (like the header), edit the matching file in
`src/components/`.

## 5. What's mocked vs. real, and what to do next

This build is 100% front-end — it looks and behaves like the real app, but two things
are currently simulated:

- **Login/Sign Up** — accounts are stored in your browser's localStorage, not a real
  database. Anyone using a different browser/device won't see the same account.
  To make this real: build a backend (Node/Express, or a service like Supabase or
  Firebase) with a `users` table and real password hashing, then swap the functions
  in `src/context/AuthContext.jsx` for `fetch()` calls to that backend.

- **AI Assistant** — replies are canned (`src/pages/AIAssistant.jsx`, `mockReply()`
  function). To make it a real AI assistant, call the Anthropic API from a small
  backend endpoint (never call it directly from the browser with your API key
  exposed), passing the user's message plus their current inventory data as context.

- **Inventory data** — lives in React state (`InventoryContext.jsx`), seeded from
  `mockData.js`. To make it persistent and shared across devices, you'd replace this
  with real API calls to a database (e.g. Postgres) that stores products and
  transactions per business.

None of this blocks you from using the app today — it's fully interactive. These are
just the seams where "demo" becomes "production" whenever you're ready for that step.

## 6. Common issues

- **`npm install` fails** — make sure you're in the `simms-app` folder in the terminal
  (check with `pwd` on Mac/Linux or `cd` with no args on Windows shows the path).
- **Port 5173 already in use** — stop other running dev servers, or Vite will
  automatically pick the next free port (check the terminal output for the actual URL).
- **Blank page in browser** — check the terminal for red error text, and check the
  browser console (F12 → Console tab) for errors.
