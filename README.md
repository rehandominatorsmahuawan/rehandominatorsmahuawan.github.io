# Rehan Dominators Mahuawan (RDM)

Official digital platform for **Rehan Dominators Mahuawan** — cricket team from Mahuawan, Gopalganj, Bihar. Includes the public team website, access portals hub, live Firebase sync, and the Capacitor Android app with automatic OTA updates.

## Features

- **Public Team Website**: Squad showcase, live match centre & ball-by-ball scorecards, career records, tournaments, Playing XI, honours, gallery, news, and official updates.
- **Portals Hub (`portals.html`)**: Direct access gates for the Admin Workspace and all 17 password-protected Player Profile portals.
- **Android APK & OTA (`android-web/`, `android/`)**: Native Capacitor wrapper with in-app live scoring, shareable match posters, offline queue with retry, and automatic OTA bundle updates.
- **Real-Time Firebase Sync**: Shared Firestore backend connecting the Website, PWA, and installed Android APKs.

## Project Structure

- `index.html`, `portals.html`, `style.css`, root `*.js` — Public website, portals hub, PWA, and live Firebase modules.
- `android-web/` — Source for the Android APK web bundle.
- `android/` — Native Android / Capacitor project used by GitHub Actions to build signed APKs.
- `dist-android/` & `ota/` — Built Android web bundle and OTA zip package.
- `assets/` & `src/assets/images/` — Team crest, trophies, social preview banner, bundled fonts, and editorial imagery.
- `scripts/` — Build, version-bumping, and syntax-check scripts.
- `server.ts` — Express server serving the web app and `/apk/` preview locally.

## Common Scripts

```bash
npm install             # Install dependencies
npm run dev             # Run local dev server on port 3000
npm run lint            # Syntax-check all JS/MJS files
npm run build           # Build production website into dist/
npm run android:sync    # Build Android web bundle, OTA zip, and sync Capacitor
npm run version:bump -- 39.0.0   # Bump cache-busting versions across all files
```

## Automated APK Builds

Pushing to `main` triggers `.github/workflows/android-apk.yml`, which syncs Android assets, builds the signed release APK, uploads build artifacts, and publishes `RDM-Official.apk` to the `latest` GitHub Release.
