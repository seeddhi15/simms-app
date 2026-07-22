# SIMMS — Native Android & iOS App Guide

This project now has native app wrappers (via a tool called **Capacitor**) around your
existing SIMMS web app. This turns your React app into a real Android/iOS app that
installs like any other app on a phone — no browser needed.

## How this works (in plain terms)

- Your app's actual UI/logic still lives in `src/` — nothing there changed.
- `npm run build` compiles that into the `dist` folder (plain HTML/CSS/JS).
- Capacitor wraps `dist` inside a native Android project (`android/` folder) and a
  native iOS project (`ios/` folder), each of which is a real app shell that a phone
  can install.
- Whenever you change your app's code, you rebuild and "sync" it into both native
  projects (steps below) — you don't need to touch `android/` or `ios/` by hand.

---

## PART 1 — Android (works fully on Windows, right now)

### One-time setup
1. Install **Android Studio**: https://developer.android.com/studio
   - During setup, let it install the "Android SDK" and "Android Virtual Device" — just
     click through the defaults.
2. Open **Android Studio** once, so it finishes its first-time setup.

### Build & run your app
1. Open a terminal in your `simms-app` project folder (same as before).
2. Install dependencies (only needed once, or after pulling new code):
   ```
   npm install
   ```
3. Build the web app and sync it into the native Android project:
   ```
   npm run build
   npx cap sync android
   ```
4. Open the Android project in Android Studio:
   ```
   npx cap open android
   ```
   This launches Android Studio with your project already loaded.
5. In Android Studio, wait for it to finish "Gradle sync" (a progress bar at the
   bottom — can take a few minutes the first time).
6. Click the green **▶ Run** button at the top. It'll ask you to pick a device:
   - **Emulator** (a virtual phone on your computer) — pick "Create Virtual Device" if
     none exist yet, choose any Pixel phone, click Next/Finish, then Run.
   - **Real phone** — plug your Android phone in via USB, enable "Developer Options →
     USB Debugging" on the phone (search "how to enable USB debugging [your phone
     model]" if you're not sure), and select it from the device list.
7. Your app installs and opens automatically.

### Getting a real, installable file (.apk) to share with others
1. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**
2. When it finishes, click "locate" in the popup notification — this shows you the
   `.apk` file (usually inside `android/app/build/outputs/apk/debug/`).
3. Send that `.apk` file to any Android phone (WhatsApp, email, Google Drive, USB) —
   they open it and tap install (they'll need to allow "install from unknown sources"
   the first time, since it's not from the Play Store).

### Publishing to the Google Play Store (optional, later)
Requires a one-time $25 Google Play Developer account: https://play.google.com/console/signup
Once you have that, Android Studio's **Build → Generate Signed Bundle/APK** creates
the file the Play Store needs — this is a bigger step, ask me when you're ready for it.

---

## PART 2 — iOS (needs a cloud Mac — you can't build this on Windows)

Apple only allows iOS apps to be built using Xcode, which only runs on macOS. Since
you're on Windows, here's the realistic path:

### Option A — Codemagic (recommended, has a free tier)
1. Push this project to a GitHub repository (free account at https://github.com if
   you don't have one — ask me and I'll walk you through this step when you're ready).
2. Sign up at https://codemagic.io — it builds iOS apps in the cloud from your GitHub
   repo, no Mac required on your end.
3. Connect your repo, and Codemagic auto-detects the `ios/` folder from this project.
4. You'll still need an **Apple Developer account** ($99/year, from Apple directly) to
   install the app on a real iPhone or publish it to the App Store — this is an Apple
   requirement, not something any tool can bypass.

### Option B — Rent a cloud Mac
Services like MacinCloud (https://www.macincloud.com) let you rent remote access to a
real Mac by the hour/month, where you'd run Xcode directly, same as if you owned one.

**Bottom line:** Android you can fully build and test today, for free, on your current
computer. iOS requires either a cloud build service (Codemagic) or a rented Mac, plus
an Apple Developer account — there's no free/local way around this on Windows.

---

## Folder additions from this update

```
simms-app/
├── android/              NEW — native Android project (open with Android Studio)
├── ios/                  NEW — native iOS project (needs macOS/Xcode or cloud build)
├── capacitor.config.ts   NEW — app name/ID + tells Capacitor where your built web app is
```

Everything else (`src/`, `package.json`, etc.) works exactly as before.
