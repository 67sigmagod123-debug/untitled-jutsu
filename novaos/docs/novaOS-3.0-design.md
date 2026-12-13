# novaOS 3.0 — Modular App Platform

## Goals
- Import application modules only when a user opens the corresponding app.
- Give each app its own file and a documented mount/dispose lifecycle.
- Keep shared runtime services in the desktop shell: storage, notifications, app registry, theme, window controls, downloads, and site configuration.
- Make external website failures recoverable with an explicit external-browser handoff.
- Keep site personalization safe and exportable.

## App module contract
Every module in `apps/` exports `mount(root, runtime)`. It returns an optional disposer. The shell calls the disposer when a window closes, an optional app is uninstalled, or novaOS restarts/shuts down. App-only timers, observers, fetches, microphone streams, video elements, object URLs and animation frames must be released there.

## Production source
The desktop shell and public configuration are hosted by Sitelink. App modules and their shared CSS are pinned to the `novaos-3.0` GitHub branch and loaded only when an app is launched. A module load failure displays an app error panel without taking down the desktop.

## App set
Core apps: Files, Browser, Notes, Calculator, Settings, Terminal, Music, Calendar and Reminders.
Optional apps: Photos, Contacts, Mail, Clock, Weather, Paint, Voice Memos, nova AI, GitHub Explorer, 3D Studio, App Store, System Monitor, Documents, Video Player and Code Studio.
Master Studio is hidden and is unlocked through the documented multi-app easter egg.

## Capability boundaries
- novaOS is a browser desktop, not a bootable kernel or independent Chromium/WebKit engine.
- Some websites prohibit iframe embedding; the Browser retains a user-initiated open-in-system-browser fallback.
- The app manages only novaOS first-party privacy cookies. It cannot read or clear a different origin's cookies.
- nova AI connects to a user-run local model server. It does not silently install a model or embed private API credentials.
- Photos, documents and recordings are stored locally using browser storage where supported. Local data may be cleared by the user or the browser.
- Browser APIs expose only limited system information; System Monitor reports only what is available.

## Master Studio
The hidden Master Studio edits site content, appearance, desktop widgets/icons, and app names/visibility/order in the current browser profile. It exports a validated `novaos-site-config.json` pack. For a global change, that file is committed as root `site-config.json` to the GitHub release branch and the site is republished through Sitelink. Master Studio does not store GitHub credentials or publish itself.

## External libraries
3D Studio loads Three.js r180 from the GitHub project through jsDelivr when opened. It falls back to a lightweight animated CSS object if loading or WebGL fails. See `THIRD-PARTY-NOTICES.md`.
