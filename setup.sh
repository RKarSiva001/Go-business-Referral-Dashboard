#!/bin/bash
# ==========================================================
# Go Business — Referral Dashboard
# Folder/File scaffolding script (run in Git Bash)
# Usage: bash setup-project-structure.sh
# (run this from inside your project root, after:
#  npm create vite@latest . -- --template react)
# ==========================================================

set -e

ROOT="src"

# ---- Top-level src folders ----
mkdir -p "$ROOT"/{components,pages,context,hooks,services,utils,routes,assets}

# ---- Reusable Components (each gets its own folder: .jsx + .css) ----
COMPONENTS=(
  "Navbar"
  "Footer"
  "LoginForm"
  "Overview"
  "ServiceSummary"
  "ShareReferral"
  "SearchSort"
  "ReferralsTable"
  "ReferralTableRow"
  "Pagination"
  "Loader"
  "ErrorMessage"
  "DarkModeToggle"
  "ProtectedRoute"
)

for comp in "${COMPONENTS[@]}"; do
  dir="$ROOT/components/$comp"
  mkdir -p "$dir"
  touch "$dir/$comp.jsx"
  touch "$dir/$comp.css"
done

# ---- Pages (each gets its own folder: .jsx + .css) ----
PAGES=(
  "Login"
  "Dashboard"
  "ReferralDetail"
  "NotFound"
)

for page in "${PAGES[@]}"; do
  dir="$ROOT/pages/$page"
  mkdir -p "$dir"
  touch "$dir/$page.jsx"
  touch "$dir/$page.css"
done

# ---- Context providers ----
mkdir -p "$ROOT/context/AuthContext"
touch "$ROOT/context/AuthContext/AuthContext.jsx"

mkdir -p "$ROOT/context/ThemeContext"
touch "$ROOT/context/ThemeContext/ThemeContext.jsx"

# ---- Hooks ----
touch "$ROOT/hooks/useReferrals.js"
touch "$ROOT/hooks/useAuth.js"

# ---- Services (API layer) ----
touch "$ROOT/services/api.js"
touch "$ROOT/services/authApi.js"
touch "$ROOT/services/referralsApi.js"

# ---- Utils ----
touch "$ROOT/utils/formatDate.js"
touch "$ROOT/utils/formatCurrency.js"
touch "$ROOT/utils/cookies.js"

# ---- Root app files ----
touch "$ROOT/App.jsx"
touch "$ROOT/App.css"
touch "$ROOT/main.jsx"
touch "$ROOT/index.css"

echo ""
echo "Folder structure created successfully under ./$ROOT"
echo ""
find "$ROOT" -type f | sort