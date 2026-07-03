# Nexa Live — Design Deliverable

**Version:** 1.0 · **Type:** Premium Modern Real Estate Platform
**Language:** Arabic (RTL) · **Platform:** iOS & Android

---

## Quick Start

Open **`index.html`** in any modern browser to start exploring.

```bash
# Just double-click index.html
# OR run a local server:
python -m http.server 8000
# Then open http://localhost:8000
```

---

## Project Structure

```
nexalive-design/
├── index.html              ← Main landing page (start here)
├── cover.html              ← Page 1: Cover / Design System
├── framework.html          ← Page 2: 24 Wireframes (B&W)
├── ui.html                 ← Page 3: Navigation to UI groups
├── logo.html               ← Animated logo showcase
│
├── screens/                ← Page 3 UI/UX: 26 high-fidelity screens
│   ├── ui-auth.html        ← 8 screens: Auth & Onboarding
│   ├── ui-home.html        ← 4 screens: Home, Live, Chat
│   ├── ui-property.html    ← 4 screens: Listings, Details, Search, Add
│   ├── ui-account.html     ← 6 screens: Profile, Settings, Saved, etc
│   └── ui-dashboards.html  ← 4 screens: Company, Admin, Schedule
│
├── css/
│   ├── tokens.css          ← Design tokens (colors, type, spacing)
│   ├── components.css      ← Reusable components library
│   └── ui-screens.css      ← Hi-fi screen styles
│
├── js/
│   └── theme.js            ← Day/night mode toggle
│
└── README.md               ← This file
```

---

## Pages Summary

### 1. Cover (cover.html)
Complete design system documentation including:
- Brand identity (logo, colors, typography)
- Full color palette with shades (primary 50-900)
- Typography scale (Cairo, 6 sizes)
- Spacing system (8pt grid)
- Border radius scale
- Elevation / shadows
- 24-icon library
- Component showcase

### 2. Framework (framework.html)
**24 black & white wireframes** organized in 5 groups:
- **A · Authentication** (8): Splash, Onboarding × 3, Login, Register, OTP, Success
- **B · Home & Live** (4): Home, Live Viewer, Live Host, Chat
- **C · Property** (4): Listings, Details, Search, Add
- **D · Account** (4): Profile, Edit, Notifications, Settings
- **E · Dashboards** (4): Company, Admin

### 3. UI/UX (ui.html → screens/)
**26 high-fidelity final designs** distributed across 5 files:
- Same groups as Framework but with full color, brand, and detail

### 4. Logo (logo.html)
Standalone animated logo showcase with day/night mode toggle.

---

## How to Use with Figma

You have 3 options to bring this into Figma:

### Option 1: Drag-drop screenshots (Easiest)
1. Open each HTML file in Chrome/Safari
2. Press `F12` to open DevTools → Toggle device toolbar (`Ctrl+Shift+M`)
3. Select "iPhone 14 Pro" preset
4. Take screenshots with `Ctrl+Shift+S` (or extension like "GoFullPage")
5. Drag PNG/JPG screenshots directly into Figma
6. Use Figma's "Trace" to convert to editable vector

### Option 2: Import HTML to Figma via plugin
1. Install the **"HTML to Figma"** or **"Web to Figma"** plugin
2. Open the HTML file locally
3. Use the plugin to import → Figma reads the HTML/CSS and recreates it as editable layers
4. Every element is then native Figma with full editability

### Option 3: Recreate manually using the design system
1. Open `cover.html` to grab all design tokens
2. Create a Figma file with the exact color palette, type scale, and spacing
3. Build each screen using the screenshots as reference
4. Best for production-ready handoff

---

## Editing the Code

Every element is editable:

```css
/* Change primary color globally */
:root {
  --primary: #4DB6AC;        /* Your brand color */
  --primary-dark: #2E8C83;    /* Hover/active state */
}

/* Change typography */
:root {
  --font-primary: 'Cairo';   /* Or any font you want */
  --text-h1: 32px;
}
```

All design tokens are in `css/tokens.css` — change once, updates everywhere.

---

## Features

- ✅ Day/night mode toggle (top right)
- ✅ Arabic RTL throughout
- ✅ Cairo + Inter fonts (Google Fonts)
- ✅ Fully responsive
- ✅ Pure HTML/CSS/JS — no build step
- ✅ All 24+ screens editable
- ✅ Animated logo with sequence
- ✅ Premium color palette
- ✅ Production-ready handoff

---

## Browser Support

Chrome 90+ · Firefox 88+ · Safari 14+ · Edge 90+

---

## Notes

- All UI screens use CSS-only illustrations (no external image assets needed)
- Property images use beautiful color gradients as placeholders
- Avatar placeholders use gradient backgrounds with initials
- All animations are CSS-based (no JavaScript animations)

---

© 2026 Nexa Live · Premium Real Estate Live Broadcasting Platform
