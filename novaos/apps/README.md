# novaOS app modules

Each module is imported only when the user opens its app. Modules export `mount(root, runtime)` and return a disposer when they own timers, observers, network requests, media streams, object URLs or animation frames.

| Module | App | Main behavior |
|---|---|---|
| `files.js` | Files | Local folders and text files |
| `browser.js` | nova Browser | Tabs, navigation and frame compatibility fallback |
| `notes.js` | Notes | Autosaved local notes |
| `calculator.js` | Calculator | Arithmetic |
| `settings.js` | Settings | Themes, wallpaper and privacy |
| `terminal.js` | Terminal | Local shell commands and Master Studio step |
| `music.js` | Music | Local audio playback |
| `calendar.js` | Calendar | Month navigation |
| `reminders.js` | Reminders | Local reminders |
| `photos.js` | Photos | IndexedDB photo library and edits |
| `contacts.js` | Contacts | Address book and vCard export |
| `mail.js` | Mail | Local drafts and mail-client handoff |
| `clock.js` | Clock | World clocks, stopwatch and timer |
| `weather.js` | Weather | Open-Meteo city search and forecast |
| `paint.js` | Paint | Canvas drawing and PNG export |
| `voice-memos.js` | Voice Memos | Microphone capture and local recordings |
| `ai-studio.js` | nova AI | Connect to a local model endpoint |
| `github-explorer.js` | GitHub Explorer | Search public GitHub repositories |
| `three-studio.js` | 3D Studio | Three.js scene with CSS fallback |
| `app-store.js` | App Store | Optional app install/remove |
| `system-monitor.js` | System Monitor | Browser-visible memory/storage and app lifecycle |
| `documents.js` | Documents | Local text/Markdown editor |
| `video-player.js` | Video Player | Local video queue and subtitle track |
| `code-studio.js` | Code Studio | HTML/CSS/JS editor and sandbox preview |
| `master-studio.js` | Master Studio | Hidden local site-control console |
| `db.js` | Shared database | IndexedDB abstraction for blobs |
| `apps.css` | Shared styles | Common app UI and responsive surfaces |

A module should not create page-wide event listeners or timers at import time. Put initialization inside `mount`, and undo it in the returned cleanup function.
