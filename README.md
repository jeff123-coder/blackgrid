# BlackGrid

> **Intune made simple.**

BlackGrid is a premium, enterprise-grade Microsoft Intune dashboard designed for employees, IT admins, managers, and organizations. It makes Microsoft Intune simple, professional, and visually premium.

---

## ✨ Features

- **Dashboard** — Real-time device health overview with stats, charts, and recent alerts
- **Devices** — Full device fleet management with table and grid views, filters, and sorting
- **Device Details** — Deep-dive into any device with plain-English issue explanations, health metrics, and remote IT admin actions
- **Search** — Universal search across devices, users, and compliance status with quick filters
- **Alerts** — Centralized alert management for critical, warning, and info-level events
- **Connect Microsoft** — Guided Intune OAuth onboarding flow

---

## 🎨 Design

BlackGrid features a **premium glossy black UI** inspired by:
- Luxury piano black surfaces
- High-end automotive interiors
- Premium enterprise SaaS dashboards (Vercel, Linear, Stripe)

**Design system highlights:**
- Piano black glassmorphism cards with heavy reflections
- Subtle metallic surfaces and frosted glass panels
- Soft blue accent system (`#3b82f6`)
- High contrast, readable typography (Inter)
- Responsive desktop + mobile layout

---

## 🗂 Project Structure

```
blackgrid/
├── src/
│   ├── index.css                    # Global styles, design tokens, glass card system
│   ├── components/
│   │   └── Sidebar.jsx              # Main navigation sidebar
│   └── pages/
│       ├── LoginPage.jsx            # Premium login with Microsoft OAuth
│       ├── CreateAccountPage.jsx    # Organization onboarding
│       ├── ConnectMicrosoftPage.jsx # Intune connection flow
│       ├── DashboardPage.jsx        # Main dashboard with stats & charts
│       ├── DevicesPage.jsx          # Device fleet list & grid view
│       ├── DeviceDetailsPage.jsx    # Per-device deep-dive
│       └── SearchPage.jsx           # Universal search
├── entities/
│   ├── Organization.json
│   ├── Device.json
│   ├── Alert.json
│   └── ActivityLog.json
└── README.md
```

---

## 🚀 Tech Stack

- **Frontend:** React (JSX), CSS custom properties
- **Backend:** Base44 platform (managed database, auth, APIs)
- **Data:** Base44 entities (Organization, Device, Alert, ActivityLog)
- **Auth:** Microsoft OAuth via Intune connector

---

## 📊 Data Entities

| Entity | Description |
|--------|-------------|
| `Organization` | Company name, size, Microsoft tenant info |
| `Device` | Full device inventory with health, compliance, OS, apps |
| `Alert` | Security and compliance alerts with severity levels |
| `ActivityLog` | Audit trail of device and user actions |

---

## 🔐 Security

- Microsoft secure authentication (no passwords stored)
- Read-only access to Intune data
- Organization-scoped data isolation
- Encrypted data at rest

---

## 🏢 Brand

**BlackGrid** — Premium. Professional. Trustworthy.

*Built for IT teams who want enterprise power without enterprise complexity.*
