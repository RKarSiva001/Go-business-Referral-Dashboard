# Go Business — Referral Dashboard

A responsive React.js referral management dashboard with authentication, search/sort/pagination, referral sharing, and a detail view.

## Tech Stack

- React.js (functional components + hooks only)
- React Router v6
- Axios
- Bootstrap (base utilities) + custom CSS (Flexbox, CSS variables for theming)
- js-cookie

## Features

- Email/password authentication against a live API, JWT stored in a cookie
- Protected routes (`/`, `/referral/:id`) redirecting unauthenticated users to `/login`
- Dashboard: overview metrics, service summary, referral link/code sharing with copy-to-clipboard
- Referrals table: debounced search, sortable by date, client-side pagination (10 rows/page)
- Referral detail page with graceful "not found" fallback
- Dark mode toggle
- Fully responsive (desktop, tablet, mobile — table collapses into stacked cards on small screens)
- Accessible markup: labeled inputs, `aria-label`s on landmark sections, `role="alert"` on errors

## Getting Started

\`\`\`bash
git clone <your-repo-url>
cd go-business-referral
npm install
npm run dev
\`\`\`

## Test Credentials

- Email: `admin@example.com`
- Password: `admin123`

## Folder Structure

\`\`\`
src/
  components/   → one folder per component (.jsx + .css)
  pages/        → one folder per route (.jsx + .css)
  context/      → AuthContext, ThemeContext
  hooks/        → useReferrals
  services/     → api.js, authApi.js, referralsApi.js
  utils/        → formatDate, formatCurrency, cookies
  App.jsx       → routing
  main.jsx      → app entry point
\`\`\`

## Live Deployment

Deployed on Vercel: https://go-business-referral-dashboard-tan.vercel.app/
