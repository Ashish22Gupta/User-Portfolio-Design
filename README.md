# 🚀 User Portfolio Design
### A Modern, Feature-Rich Admin Dashboard in React

> ⚠️ **DISCLAIMER:** This is a **personal learning and portfolio project**. It is a UI/UX-focused dashboard template built with React, Tailwind CSS, and Chart.js for educational and demonstration purposes. Authentication is **mocked** — no backend, real user data, or payment processing is involved. All metrics, transactions, and user profiles are fictional sample data.

A modern, fully responsive admin dashboard built with React 18, Tailwind CSS, and Chart.js. It features authentication flows, a profile editor with image upload, interactive analytics charts, a billing dashboard, sortable data tables, toast notifications, and even a VR-themed immersive view — all wrapped in a collapsible sidebar layout that adapts seamlessly from desktop to mobile.

![Version](https://img.shields.io/badge/Version-1.0.0-4F46E5)
![Status](https://img.shields.io/badge/Status-Portfolio%20Project-F4B400)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-2D6A4F)
![React](https://img.shields.io/badge/React-18-61DAFB)

---

## 🔗 Links

- **Live Demo:** [new-user-dashboard.netlify.app](https://new-user-dashboard.netlify.app/)
- **Source Code:** [github.com/Ashish22Gupta/User-Portfolio-Design](https://github.com/Ashish22Gupta/User-Portfolio-Design)

---

## ✨ Implemented Features

### 📊 Dashboard Analytics
- **Live Metrics Cards** — Four stat cards (Today's Money, Users, New Clients, Sales) with positive/negative trend indicators.
- **Interactive Bar Chart** — Sales overview for Jan–Jul with rounded bars and hover tooltips (Chart.js).
- **Revenue Sources Pie Chart** — Five-segment breakdown (Direct, Social, Referral, Organic, Paid).
- **Performance Trend Line Chart** — Seven-month trend with filled area and smooth tension curve.
- **Consistent Chart Styling** — All charts share an indigo color palette and gridless x-axis for a clean look.

### 🔐 Authentication (Mocked)
- **Sign In Page** — Email + password form with show/hide toggle, "Remember me", and social login placeholders (Google, GitHub).
- **Sign Up Page** — Full registration with profile image upload, password confirmation, and client-side validation.
- **Mocked Login** — Accepts any valid email format; user data is saved to `localStorage` under the `user` key.
- **Loading States** — Buttons show spinner + "Signing in..." / "Creating account..." during the simulated 1s API call.

### 👤 Profile Management
- **Editable Profile** — Toggle between view and edit modes with a smooth transition.
- **Image Upload** — Base64 preview with 2MB size cap and image-type validation.
- **Password Change** — Optional password update with confirm-match validation.
- **Persistent Updates** — Saves to `localStorage` on save and reflects immediately across the app.

### 💳 Billing Dashboard
- **Credit Card Visual** — Gradient indigo card with masked number (`•••• 7852`), holder name, expiry, and Mastercard logo.
- **Balance Cards** — Monthly salary and PayPal balance widgets with icon and pill badges.
- **Recent Invoices** — Three most recent invoices with date, invoice ID, amount, and download icon.
- **Payment Methods** — List of saved cards with "Primary" badge and edit buttons.
- **Billing Information** — Editable customer records (name, company, email, VAT) with edit/delete actions.
- **Transaction List** — Recent transactions color-coded red (subscription) vs. green (deposit).

### 📋 Data Tables
- **Authors Table** — Team members with avatar, role, online/offline status, employed date, and edit/action buttons.
- **Projects Table** — Project name, budget, status badge (working/done/canceled), and progress bar.
- **Tabbed Navigation** — Switch between Authors and Projects views without leaving the page.
- **Pagination Footer** — "Showing 1 to 6 of 6" with Previous/Next buttons.

### 🔔 Notifications System
- **Alert Examples** — Four dismissible alert styles: success (green), info (blue), warning (yellow), error (red).
- **Toast Notifications** — Clickable buttons spawn temporary toasts that auto-dismiss after 5 seconds.
- **Tabbed Interface** — Separate tabs for Alerts and Toast demos.
- **Stackable Toasts** — Multiple toasts can appear stacked in the bottom-right corner.

### 🎮 Virtual Reality Dashboard
- **Animated Grid Backdrop** — 25 pulsing cells with randomized animation delays for a sci-fi feel.
- **Five Widget Cards** — Weather, To Do, Now Playing, Emails, and Messages.
- **Interactive Music Widget** — Play/pause toggle with skip buttons (UI only).
- **Glassmorphism Cards** — Semi-transparent cards with `backdrop-filter` and hover glow.

### 🌍 RTL Support
- **Full Right-to-Left Layout** — Wraps the dashboard in `dir="rtl"` with flipped text alignment.
- **Icon Flipping** — Directional icons mirror via `.flip-icon` CSS class.
- **Form Control Adjustments** — Checkbox and dropdown positions mirror correctly.

### 🎨 UI / UX Polish
- **Collapsible Sidebar** — Main nav items + collapsible "Account" submenu (Profile, Sign In, Sign Up).
- **Lucide Icons** — Consistent icon library across every component.
- **Gradient Brand Header** — Indigo-to-dark dashboard title with monitor icon.
- **Lucide `Github` Icon** in the sidebar footer — "Made by Gupta Ashish".
- **Dark Modal Logout** — Confirmation modal with red destructive "Sign Out" button.

### 📱 Fully Responsive Design
- **Desktop (≥lg):** 3-column dashboard grids, 2-column billing layout.
- **Tablet (≥md):** Charts and tables collapse from 3 to 2 columns.
- **Mobile (<md):** All grids become single-column; tables scroll horizontally.
- **Collapsible Sidebar** — Adapts from fixed sidebar to mobile drawer.

---

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | React 18, React Router DOM 7 |
| **Styling** | Tailwind CSS 3, PostCSS, custom glassmorphism utilities |
| **Charts** | Chart.js 4, React-ChartJS-2, Recharts |
| **Icons** | Lucide React |
| **State** | React `useState` / `useEffect`, `localStorage` persistence |
| **Hosting** | Netlify |
| **Build** | Vite / Create React App |

---

## 📁 Project Structure

```text
User-Portfolio-Design/
├── public/
│   └── index.html
│
├── src/
│   ├── App.jsx                          # Root component + routing
│   ├── Dashboard.jsx                    # Dashboard overview layout
│   ├── Options.jsx                      # Sidebar navigation
│   │
│   ├── Dashboard/
│   │   ├── HistoryData.jsx              # 4 metric cards
│   │   ├── Charts.jsx                   # Chart container
│   │   ├── WorkDoneMonthlyBasis.jsx     # Projects + Orders section
│   │   └── work done monthly basis/
│   │       └── Workdone.jsx             # Project + Order cards
│   │
│   ├── Charts/
│   │   ├── BarChart.jsx                 # Sales overview
│   │   ├── Linechart.jsx                # Performance trend
│   │   └── Piechartdiagram.jsx          # Revenue sources
│   │
│   ├── Tables/
│   │   ├── Table.jsx                    # Tab container
│   │   ├── Authorstable.jsx             # Authors data grid
│   │   └── Projectstable.jsx            # Projects data grid
│   │
│   ├── Billing.jsx                      # Billing dashboard
│   ├── VirtualReality.jsx               # VR-themed widgets
│   ├── Notifications.jsx                # Alerts + toasts
│   ├── Profile.jsx                      # Profile editor
│   ├── Signin.jsx                       # Login page
│   ├── Signup.jsx                       # Registration page
│   ├── Logout.jsx                       # Logout confirmation modal
│   └── RTL.jsx                          # RTL wrapper
│
├── package.json
└── tailwind.config.js
