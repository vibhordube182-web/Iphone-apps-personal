# Lyceum

A morning news briefing for iPhone, in the spirit of The Economist Espresso, with Greek philosophy woven through it.

- **Five realms** with Greek names: *Polis* (geopolitics), *Techne* (tech), *Agora* (current affairs), *Oikonomia* (economy), *Sophia* (ideas).
- **The Daily Logos**: a different Greek maxim each day, with a "lens" for reading that day's news.
- Numbered, bite-sized stories; tap to open in reader mode.
- Optional morning notification (carries the day's maxim).
- No backend or API keys: live RSS feeds are fetched on-device and cached for offline reading.
- Light and dark mode, Greek-key ornament, serif typography.

## Web app (no Mac, no signing)

`web/` is an installable web app version of Lyceum, personalised for its owner (Melbourne/Mumbai news and weather, Musk-orbit and longevity sections, rock and football, a daily Greek reading and a streak). Edit `GROUPS`/`FEEDS` in `scripts/fetch_news.py` and `NAME`/`CITIES` in `web/index.html` to retune it. A GitHub Action (`daily-edition.yml`) fetches the feeds every morning and publishes it to GitHub Pages. Open the Pages URL in Safari on your iPhone, tap Share, then Add to Home Screen.

One-time setup: merge to `main`, then Settings, Pages, Source: *GitHub Actions*, then run *Daily edition* once from the Actions tab.

### Morning alert and icon badge (Web Push)

The job runs every hour. Each run refreshes the news, publishes the site and sends a motivational push (messages in `scripts/send_push.py`) to every phone for which it is 6am, 12pm, 5pm or 9pm in that phone's own timezone, which travels inside the `PUSH_SUBSCRIPTION` code (a code with no timezone is treated as Melbourne). When the app notices a new timezone it shows the new code and the link to the secret page. The phone sets the icon badge to the number of unread stories. Needs two repository secrets (Settings, Secrets and variables, Actions):

- `VAPID_PRIVATE_KEY`: the private half of the key whose public half is `VAPID_PUBLIC` in `web/index.html`.
- `PUSH_SUBSCRIPTION`: the JSON from the in-app *Copy code* button (a single object, or a JSON list for several phones).

Run *Daily edition* manually to send a test push. Pushes are skipped when the secrets are missing.

## Longform (YouTube without Shorts)

`longform/` is an installable web app that replaces the YouTube app for watching: pure `#000` (OLED), a floating glass tab bar with a separate search button, a mini player, Continue watching, Watch later and history. **Shorts never appear.** Three layers keep them out:

1. Channel feeds and channel pages use YouTube's long-form upload playlists (`UULF…`), which never contain Shorts.
2. Trending, search and everything else is filtered by length (60s or less, or up to 3 minutes when marked `#shorts` or tagged `shorts`). *Strict Shorts filter* in Settings hides anything under 3 minutes.
3. Pasted `/shorts/` links are refused.

It uses the official YouTube Data API and the official embedded player (ads inside videos still play). It is not signed in to your Google account: subscriptions, history and Watch later are stored on the phone. Four channels (PewDiePie, Sidemen, Linus Tech Tips, MrWhoseTheBoss) are added on first run; add or remove others from the Subscriptions tab.

Setup (free, about 3 minutes): in Google Cloud Console create a project, enable *YouTube Data API v3*, create an **API key** and restrict it to your site's address (HTTP referrer `https://<you>.github.io/*`). Open `https://<you>.github.io/<repo>/longform/` in Safari, paste the key, then Share, **Add to Home Screen**. The daily quota is 10,000 units (a search costs 100, everything else 1); Settings shows what you have used.

Limits of a web app: no background audio with the screen locked, and no Picture in Picture outside the video's own fullscreen player.

```sh
NODE_PATH=$(npm root -g) node longform/test/e2e.cjs [screenshot-dir]   # Playwright, YouTube mocked
```

## Native app without a Mac

GitHub's macOS servers build the app for you.

**Free (Apple ID, re-sign every 7 days):** open the repo's *Actions* tab, open the latest *Build* run and download the `Lyceum-unsigned-ipa` artifact. Unzip it to get `Lyceum.ipa`, then install it on your iPhone with [Sideloadly](https://sideloadly.io) (Windows/macOS) or AltStore, signing in with your Apple ID.

**Paid ($99/yr Apple Developer, no expiry, installs via TestFlight):**
1. In App Store Connect create an app record with your bundle ID.
2. Create an App Store Connect API key (Users and Access, Integrations, role *App Manager* or *Admin*).
3. Add repo secrets: `APPLE_TEAM_ID`, `BUNDLE_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8_BASE64` (the .p8 file, base64-encoded).
4. Run the *TestFlight* workflow from the Actions tab, then install from the TestFlight app.

## Run it on a Mac (Xcode 15+)

```sh
brew install xcodegen
xcodegen generate        # creates Lyceum.xcodeproj from project.yml
open Lyceum.xcodeproj
```

In Xcode: select the Lyceum target, then Signing & Capabilities, choose your Team and change the bundle identifier (`com.example.lyceum`). Plug in your iPhone, select it as the run destination, and press Run. A free Apple ID is enough for personal use (the app expires after 7 days unless re-installed).

## Customising

- Feeds: `Lyceum/NewsService.swift` (`FeedSource.all`)
- Stories per realm: `Realm.limit` in `Lyceum/Models.swift`
- Maxims: `Lyceum/Maxim.swift`
- Colours: `Lyceum/Theme.swift`
