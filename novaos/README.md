# novaOS 3.0 — Modular Browser Desktop

**Live site:** https://novaos.site.link  
**Source branch:** `novaos-3.0`

novaOS is a browser-hosted desktop environment with an animated startup flow, a glass desktop shell, a floating dock, movable/resizable app windows, privacy controls, and built-in productivity, creative, developer, and media apps.

## What's new in 3.0

- A lazy-loaded app system: app modules are imported only when the app is opened. Production app modules and their stylesheet are versioned as separate GitHub files and fetched from the pinned novaOS release branch through jsDelivr on demand (with JavaScript/CSS MIME types suitable for browser module loading).
- Every app has its own entry module under `apps/` and returns a cleanup function. Closing an app stops its timers, fetch requests, media streams, observers, animation loops, and object URLs.
- App Store can install and remove optional apps without deleting their saved data.
- **Video Player:** local video queue, playback speed, subtitles, next-video playback, and local-only media.
- **Code Studio:** separate HTML, CSS, and JavaScript editors, sandboxed live preview, local saving, and HTML export.
- **Contacts:** searchable address book, favorites, edit/delete, and vCard export.
- **Mail:** sample inbox, local drafts, and `mailto:` hand-off to the user's email app. It does not pretend to send mail itself.
- **Clock:** world clocks, stopwatch, laps, and countdown timer.
- **Weather:** city search and 5-day forecast using Open-Meteo, with optional location permission.
- **Photos:** local import, image preview, filters, rotation, saved edited copies, and delete.
- **Paint:** touch/mouse drawing canvas with color, size, eraser, image import, and PNG export.
- **Voice Memos:** browser microphone recording with local saving when microphone permission is granted.
- **nova AI:** connects to a local Ollama, LM Studio, or OpenAI-compatible model endpoint; it does not require or store a cloud API key.
- **GitHub Explorer:** searches GitHub's public repository API for open-source apps, libraries, AI models and image projects.
- **3D Studio:** lazy-loads Three.js r180 from the official GitHub repository through jsDelivr and provides an animated CSS preview when WebGL or the external library is unavailable.
- **System Monitor:** browser-visible storage/memory estimates and running app/module activity.
- **Documents:** local text/Markdown editor with import/export.

## Existing apps

Files, nova Browser, Notes, Calculator, Settings, Terminal, Music, Calendar, and Reminders remain available. Each has a module entry file under `apps/`. The browser and the OS shell share browser-state and window-management services with those entry modules.

## Run locally

Open `index.html` in a recent Chrome, Edge, Firefox, or Safari browser. Wait for startup and choose **Continue as Guest**. No package installation or build command is required. Browser module imports require the site to be served over HTTP(S); opening the file directly via `file://` may prevent app modules from loading. In production the separately versioned app modules are loaded through jsDelivr from the public GitHub source branch; an internet connection is therefore required to open app windows.

## App module lifecycle

Every app module exports `mount(root, runtime)`. The shell calls `mount` only after the user opens the app. The returned cleanup function is run when the window closes, is uninstalled, or novaOS restarts/shuts down. Modules should keep app-only timers, requests, observers, streams and object URLs inside `mount` and release them in the disposer.

- `index.html` — OS shell, startup/sign-in, app catalogue, window manager, runtime services and lazy app loader.
- `apps/*.js` — independent app entry points and UI logic.
- `apps/apps.css` — shared app-level component styles.
- `apps/db.js` — IndexedDB helper for image and audio blobs, with a memory-only fallback when browser storage is unavailable.
- `tests/` — browser verification suites.
- `docs/` — design notes and lifecycle contract.

## Local data and privacy

- Preferences, notes, contacts, reminders, drafts, browser state, documents and app settings are stored in first-party browser storage on this device.
- Photos and voice recordings use IndexedDB where available; the current tab uses memory-only fallback when IndexedDB is unavailable.
- novaOS's cookie manager can only read and manage cookies for the novaOS origin. Browser same-origin protections prevent it from reading other websites' private cookie stores.
- No analytics or advertising trackers are installed.
- The Code Studio preview runs in an iframe sandbox without same-origin access to the desktop, its cookies or its storage.

## Connected tools and external services

- **GitHub Explorer** uses the public GitHub Search API. Public unauthenticated requests have rate limits and can be unavailable temporarily.
- **Three.js** is imported only when 3D Studio opens from `https://cdn.jsdelivr.net/gh/mrdoob/three.js@r180/build/three.module.js`. It is distributed under the MIT License; see `THIRD-PARTY-NOTICES.md`.
- **Weather** uses Open-Meteo's public geocoding and forecast endpoints. Weather needs an internet connection.
- **nova AI** connects to a local model server on the user's computer. The model needs to be installed separately (for example, with Ollama or LM Studio) and configured to allow browser-origin requests. No model is silently downloaded.
- **Voice Memos** requires user-granted microphone access and a secure context (HTTPS or localhost).
- **Mail** hands messages to the user's own email client through `mailto:`. It does not authenticate to or send from an email provider.

## Browser / OS boundaries

novaOS is a static browser desktop, not a bootable operating-system kernel and not a separate Chromium/Safari engine. It cannot read system processes, privileged device sensors, another website's cookies, or bypass a website's iframe restrictions. Some external pages must open in the actual browser. The System Monitor only shows values the browser exposes.

## Verification

Run:

```bash
python tests/test_novaos_2.py
python tests/test_modular_apps.py
python tests/test_master_studio.py
```

The release test set covers original desktop and privacy regressions plus on-demand app loading, contacts, photos, paint, weather, video player, Code Studio, Mail, Documents, App Store install/uninstall, GitHub results, local AI endpoint handling, system monitor cleanup, media/3D fallback, restart cleanup and uncaught browser errors.

Run Node syntax checks on the inline shell and every `apps/*.js` file before publishing. See `docs/novaOS-3.0-design.md` for architecture and known capability boundaries.

## Browser site compatibility

The embedded browser supports normal HTTPS and HTTP websites that allow themselves to be framed. Websites can explicitly block iframe embedding with Content-Security-Policy `frame-ancestors` or `X-Frame-Options`, and may require browser features or storage that a nested iframe cannot provide. novaOS always keeps the address, retry and **Open in system browser** actions available, so blocked sites can be opened in the user's actual Chrome/Safari/Firefox/Edge browser. This is the compatibility fallback; novaOS does not bypass site security policies or claim every website can run inside an iframe.

## Master Studio (hidden easter egg)

Master Studio is not listed in Launchpad or App Store. Its one-use unlock sequence is: (1) open **Clock → Stopwatch**, Start, then record a Lap; (2) open **Terminal** and run `sudo nova master`; (3) open **nova Browser** and enter `nova://master`. The unlock resets on restart and is an easter egg, not an authentication or security boundary.

Master Studio can edit the site name, tagline, welcome/login text, browser start page copy, announcement banner, accent, wallpaper, light/dark appearance, animations, desktop widgets/icons, and app names/visibility/order. Edits save to the current browser profile. Export the site configuration JSON, put it in the root as `site-config.json`, commit it to the GitHub release branch, and republish through Sitelink to make the change global. It cannot write GitHub credentials or publish the site itself from browser JavaScript.