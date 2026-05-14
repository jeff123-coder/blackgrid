# BlackGrid

> **Intune made simple.**

BlackGrid is a **premium enterprise SaaS dashboard** for Microsoft Intune — designed to make device management simple, professional, and visually polished for employees, IT admins, managers, and organizations.

---

## ✨ Features

- 🖤 **Premium glossy black UI** — Piano black surfaces, heavy reflections, glassmorphism
- 📊 **Dashboard** — Real-time device stats, health overview, alerts, activity feed
- 💻 **Device Management** — Full device list with table/grid views, filters, sorting
- 🔍 **Universal Search** — Instant search across devices, users, emails, and compliance status
- 🔔 **Alerts** — Color-coded critical/warning/info alerts with plain-English descriptions
- 📋 **Device Details** — Friendly explanations + IT admin technical view with remote actions
- 🔐 **Auth Flow** — Premium login, organization signup, and Microsoft Intune connect pages

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#070709` |
| Card | `rgba(15, 15, 20, 0.85)` |
| Accent Blue | `#3b82f6` |
| Text Primary | `#f1f5f9` |
| Text Secondary | `#94a3b8` |
| Success | `#10b981` |
| Warning | `#f59e0b` |
| Danger | `#ef4444` |

Font: **Inter** (Google Fonts)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## 📁 Project Structure

```
blackgrid/
├── src/
│   ├── App.jsx               # Root app + routing
│   ├── main.jsx              # Entry point
│   ├── index.css             # Global design system (CSS vars, glass cards, buttons)
│   ├── components/
│   │   └── Sidebar.jsx       # Premium sidebar navigation
│   └── pages/
│       ├── LoginPage.jsx
│       ├── CreateAccountPage.jsx
│       ├── ConnectMicrosoftPage.jsx
│       ├── DashboardPage.jsx
│       ├── DevicesPage.jsx
│       ├── DeviceDetailsPage.jsx
│       └── SearchPage.jsx
├── entities/                 # Data schema definitions
│   ├── Organization.json
│   ├── Device.json
│   ├── Alert.json
│   └── ActivityLog.json
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛡️ Brand Identity

**BlackGrid** is built around four brand pillars:
- **Premium** — Every pixel is intentional
- **Trustworthy** — Enterprise-grade security messaging
- **Simple** — Plain-English device status for all users
- **Modern** — Clean, spacious, high-contrast UI

---

## 📄 License

MIT © BlackGrid
