# 🛒 Smart Cart — Shopping List Tracker

A professional, feature-rich shopping list tracker built with **React 18** + **Vite**.

![Smart Cart](https://img.shields.io/badge/React-18.2-61DAFB?logo=react) ![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite) ![CSS Modules](https://img.shields.io/badge/CSS-Modules-orange)

---

## ✨ Features

### Core
- ✅ **Add / Edit / Delete** items with a rich modal form
- ✅ **Toggle purchased** status with animated checkbox
- ✅ **Progress bar** — shows % of items purchased
- ✅ **Persistent storage** — auto-saved to `localStorage`

### Item Details
- 📦 **Quantity + Unit** — flexible units (pcs, kg, L, pack, dozen…)
- 💲 **Price per unit** — calculates subtotal per item automatically
- 🏷️ **Priority** — Low / Medium / High with color-coded badges
- 📂 **Category** — 12 grocery categories (Produce, Dairy, Meat, Bakery…)
- 📅 **Buy By Date** — flags items as "Overdue" or "Today"
- 📝 **Notes** — optional brand/preference note per item

### List View
- 🔍 **Search** by name or note
- 🗂️ **Filter** by category and status (pending/purchased)
- 🔀 **Sort** by latest, name, price, priority, due date
- 🧹 **Bulk actions** — Clear purchased, Mark all, Reset all

### Cart View
- 🛒 **Grouped by category** with per-category subtotals
- 📊 **Order summary** with full breakdown
- 🏁 **All-done state** when everything is purchased

### Stats Header
- Total items, purchased count, remaining budget, total budget
- Overdue alert banner
- High-priority pending alert

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x (or yarn / pnpm)

### Installation

```bash
# 1. Navigate to the project folder
cd smart-cart-shopping-list

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The app will open at **http://localhost:3000** automatically.

### Available Scripts

| Command         | Description                          |
|-----------------|--------------------------------------|
| `npm run dev`   | Start dev server with hot-reload     |
| `npm run build` | Build for production → `/dist`       |
| `npm run preview` | Preview production build locally   |
| `npm run lint`  | Lint source files with ESLint        |

---

## 📁 Project Structure

```
smart-cart-shopping-list/
├── index.html                  # HTML entry point (loads Google Fonts)
├── vite.config.js              # Vite configuration
├── package.json
├── .eslintrc.cjs
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # React root render
    ├── App.jsx                 # Main app shell + routing between views
    ├── App.module.css          # App layout styles
    ├── context/
    │   └── ShoppingContext.jsx # Global state via useReducer + Context API
    ├── hooks/
    │   ├── useListFilters.js   # Filter/sort logic
    │   └── useItemForm.js      # Form open/close/field state
    ├── utils/
    │   ├── constants.js        # Categories, units, priorities, demo data
    │   └── helpers.js          # Pure utility functions
    ├── styles/
    │   └── global.css          # CSS variables, resets, animations
    └── components/
        ├── Header.jsx / .module.css        # Title, stats, progress bar
        ├── Toast.jsx / .module.css         # Slide-in notifications
        ├── ItemForm.jsx / .module.css      # Add/Edit modal
        ├── ItemRow.jsx / .module.css       # Single item row
        ├── FiltersBar.jsx / .module.css    # Search, filter, sort
        └── CartView.jsx / .module.css      # Cart grouped view + summary
```

---

## 🎨 Design System

| Token            | Value                          |
|------------------|-------------------------------|
| Background       | `#0F0F13`                     |
| Accent Gold      | `#FFD166`                     |
| Accent Green     | `#6BCB77`                     |
| Accent Red       | `#EF476F`                     |
| Display Font     | Playfair Display              |
| Body Font        | DM Sans                       |
| Mono Font        | DM Mono                       |

All design tokens are defined as CSS custom properties in `src/styles/global.css`.

---

## 🛠️ Tech Stack

- **React 18** — UI library with hooks
- **Vite 5** — Lightning-fast build tool
- **CSS Modules** — Scoped component styles
- **Context API + useReducer** — State management
- **localStorage** — Automatic persistence

---

## 📄 License

MIT — free to use and modify.
