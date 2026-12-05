# Español B2

A Turkish-language, mobile-first Spanish study app. The static app includes level-based flashcards (A0-B2), written and speaking practice, level exams, grammar patterns, Apple Podcasts recommendations and device-local progress.

## Publish on GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Set the build source to **GitHub Actions**.
3. Push to `main` (or manually run **Deploy app to GitHub Pages** under **Actions**).
4. Wait for the deployment to finish and open the HTTPS URL shown by the workflow.
5. On iPhone, open that URL in Safari, tap **Share → Add to Home Screen**.

The deployment workflow builds the Tailwind stylesheet locally and publishes it with the app, avoiding a runtime dependency on a third-party JavaScript CDN. The service worker caches the app shell and resources as they are successfully loaded. Open the app online at least once before relying on offline access. Podcast playback requires an internet connection.

GitHub Pages is currently not published for this private repository. Pages availability for private repositories depends on the GitHub plan; if GitHub does not allow enabling Pages, keep the repository private and deploy the static files to a hosting service you control instead of making the repository public.

## Use on iPhone

- Allow microphone access in Safari when prompted. If live speech recognition is unavailable, use the iOS keyboard dictation button.
- Use the **Podcast** tab to open level-appropriate shows in Apple Podcasts. Tapping the link hands off to iOS; playback may still require a tap in Apple Podcasts.
- Flashcard mastery, listened-show markers, exam progress and unlocked levels are stored in that browser on that device. Use **Ayar → Yedeği Kopyala** regularly; browser storage is not a cross-device backup.

## Data and privacy

There is no application server or account sync. The optional GitHub content writer uses a fine-grained personal access token in the current page session only; the token is not written to local storage and is cleared when the page is closed. Grant only the minimum repository content permission required, and do not use this client-side feature for sensitive repositories.

The optional app lock only hides the interface on the current device. It is not server-side authentication or encryption.
