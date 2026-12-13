# novaOS 2.0 — Browser Desktop Edition

**Live site:** https://novaos.site.link

novaOS is a browser-based desktop environment with its own startup and sign-in flow, a desktop workspace, a glass dock, desktop widgets, movable/resizable windows, and built-in productivity apps. Version 2.0 refines the desktop into a macOS-inspired visual language while keeping the novaOS identity.

## What is included

- Animated startup and guest sign-in
- Translucent top menu bar, desktop widgets, desktop shortcuts, and floating dock
- Window management: focus, drag, resize, minimize, maximize, and close
- **nova Browser:** multi-tab interface, address/search bar, Google/DuckDuckGo/Bing search choice, back, forward, reload, home, bookmarks, history, downloads list, browser-data JSON export, Ctrl+L/Ctrl+T/Ctrl+W and Alt+Left/Right shortcuts, embedded web viewport, and open-in-system-browser fallback
- **Privacy & Cookies:** explicit consent, essential-only or optional preference cookies, first-party cookie manager, clear preferences, reset choices, and cookie-blocked local-storage fallback
- **Files:** create folders and text documents, browse locations, and open local text documents in Notes
- **Notes:** automatic local saving
- **Calculator**
- **Terminal:** help, clear, date, time, whoami, ls, neofetch, echo, open, theme, reboot
- **Music:** choose and play audio files from your own device
- **Calendar** with month navigation
- **Reminders:** create, complete, and delete saved reminders
- Wallpaper, accent, light appearance, motion controls, and reduced-motion support

## Run it

Open `index.html` in a recent version of Chrome, Edge, Firefox, or Safari. Wait for the startup sequence, then sign in or choose **Continue as guest**. No package installation or build command is required.

## Privacy and cookies

novaOS uses only two first-party cookies:

- `novaos_consent_v2` — the saved privacy choice. Essential consent is always enabled; the cookie uses `Path=/`, `SameSite=Lax`, one-year expiry, and `Secure` when served over HTTPS.
- `novaos_preferences` — optional appearance/profile preferences, created only after the user accepts preferences.

No analytics or advertising trackers are installed. Notes, files, browser data, and reminders are stored in local browser storage on the current device. The cookie manager only reads and removes cookies belonging to the novaOS origin. Browser same-origin security prevents novaOS from reading or deleting cookies belonging to unrelated websites.

## Browser limitations

The built-in browser is a browser interface inside the novaOS web app, not a separate Chromium/Safari rendering engine. It embeds websites that allow iframe display. Some sites block embedding or require privileged browser features, so the external-open control hands those pages to the user's actual browser. novaOS does not bypass those site protections or access the system browser's cookie jar.

## Verification

The release was verified using a Playwright QA harness with 14 verification groups. The downloadable `novaOS-2.0.zip` source package includes the harness at `tests/test_novaos_2.py`. It exercises startup, sign-in, consent and cookie attributes, cookie removal/reset/fallback, browser tabs/navigation/bookmarks/export/shortcuts, Files, Notes, Calculator, Terminal, Settings, Reminders, Calendar, Music file playback, Start menu search, animation preferences, mobile layout, and uncaught browser errors.

The production JavaScript can be syntax-checked by extracting the inline script and running `node --check`. See `docs/novaOS-2.0-design.md` for design goals and platform boundaries.

## Scope

novaOS is a static, browser-hosted desktop environment. It is not a bootable computer operating-system kernel and does not replace the computer's actual operating system or system browser.