# ShopAdmin — Vue 3 Admin Dashboard (Demo)

A clean, responsive admin dashboard demo built with **Vue 3 + TypeScript + Vite + Pinia + Element Plus + ECharts**. All data is mocked on the frontend, so it runs with zero backend setup.

## Features

- **Login** with route guards (demo account: `admin` / `admin123`, persisted in `localStorage`)
- **Responsive layout** — collapsible sidebar on desktop, slide-in drawer on mobile
- **Dashboard** — stat cards, revenue line chart, category pie chart, recent orders table
- **Orders** — keyword search, status filter, pagination, detail drawer, inline status update
- **Users** — search, add/edit dialog with validation, delete confirmation
- **Profile** — personal info form and change-password form with validation
- **404** page for unmatched routes

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Vue 3 (`<script setup>`, Composition API) |
| Language | TypeScript (strict) |
| Build | Vite 5 |
| State | Pinia |
| Routing | Vue Router 4 |
| UI | Element Plus |
| Charts | ECharts 5 |
| Styling | Scoped CSS + CSS variables, CSS Grid |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Demo Account

```
Username: admin
Password: admin123
```

## Project Structure

```
src/
├── main.ts                 # app entry
├── App.vue
├── router/index.ts         # routes + auth guard
├── stores/auth.ts          # login state (localStorage)
├── mock/data.ts            # mock orders, users, chart data
├── utils/format.ts         # money formatting, status tag colors
├── layout/AdminLayout.vue  # sidebar + header + content shell
├── components/
│   ├── StatCard.vue        # KPI card
│   └── ChartCard.vue       # ECharts wrapper (resize-aware)
├── views/
│   ├── Login.vue
│   ├── Dashboard.vue
│   ├── Orders.vue
│   ├── Users.vue
│   ├── Profile.vue
│   └── NotFound.vue
└── styles/index.css        # global tokens and shared helpers
```

## Deploy

The `dist/` folder is a static site — deploy it to Vercel, Netlify or Cloudflare Pages with `npm run build` as the build command and `dist` as the output directory.

## Notes

- This is a portfolio demo: auth and data are mocked, not production security.
- Code is written in TypeScript strict mode; `npm run build` runs `vue-tsc` before bundling.

## Screenshots

| Login | Dashboard |
|---|---|
| ![Login](screenshots/login.png) | ![Dashboard](screenshots/dashboard.png) |

| Orders | Users |
|---|---|
| ![Orders](screenshots/orders.png) | ![Users](screenshots/users.png) |

| Profile | Mobile |
|---|---|
| ![Profile](screenshots/profile.png) | ![Mobile](screenshots/mobile-dashboard.png) |
