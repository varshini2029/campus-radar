# CampusRadar

**Track it right, no event out of sight.**

A single feed for every club event on campus — students discover and register
in one place, admins post events, see live registration counts, and get
capacity warnings before a venue overflows.

## Features
- Role-based login detected straight from your college email
  (`name.initial.year.dept@rajalakshmi.edu.in` = student,
  add `.admin` before `@` = club admin)
- Live event feed, sorted so events happening **right now** surface first
- Click any event to open full details + a description + a Register button
- Clash detection — warns you if a new registration overlaps a time you're
  already committed to
- Notification bell (registrations, reminders, cancellations)
- Admin dashboard: create/edit/cancel events, view registrant lists, send
  reminders, automatic capacity warnings as a venue fills up
- Backed by Firebase (Auth + Firestore) — falls back to an in-memory local
  demo automatically if no Firebase project is configured, so it always runs

## Run locally
```bash
npm install
npm run dev
```

## Connect Firebase (makes data persistent + real-time across devices)
1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project** (free tier is enough)
2. **Build → Authentication → Get started → Email/Password → Enable**
3. **Build → Firestore Database → Create database → Start in test mode**
4. **Project settings → General → Your apps → Web (</>together icon)** → register the app → copy the config values
5. Copy `.env.example` to `.env` and paste in your values:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
6. Restart `npm run dev` — the landing page footer will say **CONNECTED TO FIREBASE**
   instead of local demo mode, and on first load it will auto-seed your
   Firestore `events` collection with the 10 demo events.

### Recommended Firestore security rules
Paste into **Firestore → Rules** once you're ready to lock it down:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.token.email == userId;
    }
    match /events/{eventId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /notifications/{notifId} {
      allow read: if request.auth != null && resource.data.recipient == request.auth.token.email;
      allow create: if request.auth != null;
      allow update: if request.auth != null && resource.data.recipient == request.auth.token.email;
    }
  }
}
```

## Deploy to GitHub + Vercel
```bash
git init
git add .
git commit -m "CampusRadar initial commit"
git remote add origin https://github.com/YOUR_USERNAME/campusradar.git
git push -u origin main
```
Then on [vercel.com](https://vercel.com):
1. **Add New → Project** → import your GitHub repo (Vercel auto-detects Vite)
2. Add the same six `VITE_FIREBASE_*` variables under **Settings → Environment Variables**
3. Deploy — you'll get a live URL like `campusradar.vercel.app`

Every push to `main` auto-redeploys.

## Project structure
```
src/
  components/     UI components (feed, cards, modals, admin views)
  context/        AppContext — auth, events, notifications, Firebase/local logic
  data/           seed clubs + demo events
  utils/          date/status helpers, email-role parsing
  firebase.js     Firebase init (reads .env, no-ops if unset)
  App.jsx         page routing (landing / auth / app) + tab state
  main.jsx        React entry point
```
