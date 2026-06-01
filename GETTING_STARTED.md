# TradeMentor — Simple Start Guide

You have a **complete trading platform** with **62+ screens**, a **web app**, and an **Android app** project.

## What you get

| Item | Location |
|------|----------|
| Web application | http://localhost:3000 (after start) |
| API server | http://localhost:4000/api |
| Android project | `TradeMentor/mobile/android/` |
| APK (after build) | `TradeMentor/mobile/android/app/build/outputs/apk/debug/app-debug.apk` |

**Demo login:** `demo@tradementor.com` / `User@123456`  
**Admin login:** `admin@tradementor.com` / `Admin@123456`

---

## Step 1 — Install tools (one time)

1. Install **Node.js 18+** from https://nodejs.org  
2. Install **Docker Desktop** from https://docker.com (for the database)  
3. For Android APK: install **Android Studio** from https://developer.android.com/studio  

---

## Step 2 — Start the web app (easiest)

Open **PowerShell** in the `TradeMentor` folder:

```powershell
# Start database
docker-compose up -d

# Install and run everything
npm install
cd backend
npm install
npx prisma generate
npx prisma db push
npm run db:seed
cd ..
npm run dev
```

Open your browser: **http://localhost:3000**

---

## Step 3 — Build Android APK

```powershell
cd mobile
npm install
npm run prepare
npx cap add android
cd android
.\gradlew assembleDebug
```

Your APK will be at:  
`mobile\android\app\build\outputs\apk\debug\app-debug.apk`

Copy this file to your phone and install (enable “Install unknown apps” if asked).

> **Note:** The mobile app loads the exported web UI. For live data, run the backend (Step 2) and point the app to your PC IP, or deploy the web app online first.

---

## Step 4 — Deploy online (Docker)

From the `TradeMentor` folder:

```powershell
docker compose -f docker-compose.prod.yml up -d --build
```

- Web: http://localhost:3000  
- API: http://localhost:4000  

Change `JWT_SECRET` and `POSTGRES_PASSWORD` in a `.env` file before real production use.

---

## All screens (62+)

Includes: Dashboard, Markets, Portfolio, Watchlist, Orders, AI Assistant, Analytics, Admin, Education, IPO, Paper Trading, Tax Reports, Security, API Docs, and more. Use the **sidebar** in the app to open every page.

---

## Need help?

- Backend not starting → check Docker is running (`docker-compose up -d`)  
- Login fails → run `npm run db:seed` in the `backend` folder  
- APK build fails → open `mobile/android` in Android Studio and use **Build → Build APK**
