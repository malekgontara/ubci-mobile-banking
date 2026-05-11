# UBCI Mobile Banking

End-of-studies project (PFE) at UBCI Bank (Tunis, Feb-May 2025). A cross-platform mobile banking app built with React Native (Expo) on the frontend and Node.js / Express / MongoDB on the backend, paired with the ML chequebook-eligibility models from [bank-chequebook-eligibility](https://github.com/malekgontara/bank-chequebook-eligibility).

## Features

- Authentication: login with client ID + 4-digit code, OTP verification, JWT-protected sessions
- Account overview with balances and recent activity
- Transfers: unitaire (single) and multiple (multi-beneficiary), with saved beneficiaries
- Bill payments
- Buy-Now-Pay-Later (BNPL) requests and tracking
- Checkbook requests and request history
- FX / exchange rates
- Multi-language support (French / English / Arabic) via i18n-js
- In-app chatbot
- Biometric unlock via `expo-local-authentication`
- Account deactivation, password change, profile management

## Stack

**Mobile app**
- React Native 0.79 + Expo SDK 53
- expo-router (file-based routing)
- Zustand for state, React Context for auth + language
- NativeWind (Tailwind for RN), Lucide icons
- Axios for HTTP, react-native-chart-kit for charts

**Backend**
- Node.js + Express 5
- MongoDB via Mongoose
- JWT auth, bcrypt password hashing
- CSV-based client import script

## Structure

```
.
├── app/                  expo-router screens (login, transfers, bnpl, etc.)
├── components/           shared UI components
├── viewmodels/           hooks that hold screen logic
├── context/              AuthContext, LanguageContext
├── store/                Zustand stores
├── hooks/                misc react hooks
├── locales/              fr / en / ar translations
├── assets/               images, fonts, logos
├── src/services/         frontend api client
├── api/                  shared API helpers
├── backend/
│   ├── server.js         express entry
│   ├── routes/           auth routes
│   ├── controllers/      route handlers
│   ├── models/           mongoose schemas
│   ├── middlewares/      auth middleware
│   └── scripts/          seed + CSV import
```

## Running locally

Backend:
```bash
cd backend
npm install
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm run dev
```

Mobile app:
```bash
npm install
npx expo start
```

Open Expo Go on a device or run on an Android / iOS emulator.

## Notes

The real UBCI client dataset and bank-side credentials are not included. The repo is published as a code artifact only; auth flows expect a populated MongoDB seeded from a private CSV that is not part of this repo.
