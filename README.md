# DJ GOP Ovidiu Studio Profesional v8.5 — GitHub Build (.EXE Windows & .APK Android 13+)

## Noutăți în v8.5 Profesional
1. **Scurtături Tastatură Personalizate (Toate anulate implicit):**
   - Nicio scurtătură nu mai pornește accidental.
   - Apasă butonul **⌨️ Scurtături** din bara de sus pentru a atribui, modifica, șterge sau salva propriile combinații de taste (stocate persistent în `localStorage`).
2. **Engine Audio Pad-uri & Master REC stabilizat:**
   - În `triggerSfx`, nodurile Web Audio (`MediaElementSource` + `GainNode`) sunt refolosite/deconectate curat la `ended` și `error`, eliminând scurgerile de memorie și suprapunerile de noduri.
   - În `stopMasterRecording` / `startMasterRecording`, `recDestNode` (`MediaStreamAudioDestinationNode`) este deconectat și recreat curat la fiecare sesiune de înregistrare.
   - În `loadLiveStreamUrl`, stream-urile externe sunt verificate pentru antetul CORS (`Access-Control-Allow-Origin`), comutând automat pe redare directă sigură dacă serverul radio nu expune CORS.
3. **Izolare defensivă Platform Bridge (`NativePlatformBridge`):**
   - Apelurile către interfața nativă Android (`GopAndroidBridge`) sunt încapsulate într-un adaptor defensiv cu fallback complet pentru Windows Electron și browser.
4. **Pachet Complet pentru GitHub Actions + Service Worker (`sw.js`) + Proiect Android 13+ (`android/` & `android-13-project/`):**
   - Include `.github/workflows/build-win-android13.yml`, `sw.js`, `manifest.webmanifest`, proiectul Gradle `android/` (`minSdk 33`) și configurația Electron + Capacitor.

## Cum generezi `.EXE` (Windows) și `.APK` (Android 13+) pe GitHub
1. Dezarhivează această arhivă și încarcă **tot conținutul** (inclusiv folderul ascuns `.github/workflows/build-win-android13.yml`, `android/`, `www/`, `sw.js`, `index.html`, `package.json`) în rădăcina repository-ului tău GitHub (ramura `main`).
2. Deschide tab-ul **Actions** -> rulează workflow-ul **Build Windows EXE & Android 13 APK** (sau pornește automat la `push`).
3. Descarcă din **Artifacts**:
   - **`Windows-EXE-DJ-GOP-Studio-v8.5`** -> fișiere `.exe` (NSIS Installer & Portable x64).
   - **`Android13-APK-DJ-GOP-Studio-v8.5`** -> `app-debug.apk` și `app-release-unsigned.apk` pentru Android 13+ (`minSdk 33`).
