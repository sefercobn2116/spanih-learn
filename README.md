# Español B2

A bilingual, mobile-first Spanish study app. On first visit, choose Spanish–Turkish or Spanish–English; change the pair at any time with the language button in the header. The app includes level-based flashcards (A0-B2), written and speaking practice, level exams, grammar patterns, Apple Podcasts recommendations and device-local progress.

## Publish on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Set the build source to **GitHub Actions**.
3. Push to `main` (or manually run **Deploy app to GitHub Pages** under **Actions**).
4. Wait for the deployment to finish and open the HTTPS URL shown by the workflow.
5. On iPhone, open that URL in Safari, tap **Share → Add to Home Screen**.

The project URL is <https://sefercobn2116.github.io/spanih-learn/>.

The deployment workflow builds the Tailwind stylesheet locally and publishes it with the app, avoiding a runtime dependency on a third-party JavaScript CDN. The service worker caches the app shell and resources as they are successfully loaded. Open the app online at least once before relying on offline access. Podcast playback requires an internet connection.

This project and its Pages site are public. Do not commit credentials or personal study data; learning progress stays in this browser on your device.

## Use on iPhone

- Allow microphone access in Safari when prompted. If live speech recognition is unavailable, use the iOS keyboard dictation button.
- Use the **Podcasts** tab to open level-appropriate shows in Apple Podcasts. Tapping the link hands off to iOS; playback may still require a tap in Apple Podcasts.
- Flashcard mastery, listened-show markers, exam progress and unlocked levels are stored in that browser on that device. Browser storage is not a cross-device backup.

## Data and privacy

There is no application server, account sync, admin page, or browser-side GitHub write capability. The public app cannot change this repository. App content is maintained through authenticated repository commits and published by GitHub Actions. Never put access tokens or other credentials in the app.

The language choice and study progress are saved locally in the browser. The public app does not provide authentication or protect information entered into the device.
