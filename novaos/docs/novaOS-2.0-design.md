# novaOS 2.0 Design

## Intent
Refine novaOS into a polished Apple-inspired browser desktop while retaining its own identity. The release must have real controls and reliable state, not decorative UI that pretends to perform unavailable browser or operating-system actions.

## Goals
- Translucent full-width top menu bar, floating dock, desktop widgets, rounded glass windows and fluid motion.
- Functional browser surface with tabs, navigation, address/search, search-engine preference, bookmarks, history, downloads and JSON export.
- First-party privacy consent and cookie controls for the novaOS origin.
- Persistent browser state, notes, files, reminders and preferences.
- Preserve and verify Files, Notes, Calculator, Terminal, Settings, Music, Calendar and Reminders.
- Responsive layout and reduced-motion support.

## Approaches
1. **Extend the existing single-file app (chosen):** preserves the current working app shell and static hosting model, updates the Browser and privacy flows, and avoids introducing a separate build/runtime dependency.
2. Build a custom browser engine: not feasible inside an ordinary static web page because it cannot own the host browser's rendering engine or privileged cookie jar.
3. Visual-only redesign: rejected because it would leave the requested browser, cookie and app behavior incomplete.

## Platform boundaries
- This is a browser-hosted desktop environment, not a bootable computer OS.
- Browser same-origin protections prevent novaOS from reading or clearing unrelated websites' cookies.
- Websites may block iframe embedding with CSP/X-Frame-Options or require privileged capabilities. novaOS offers an external-browser hand-off for those pages instead of bypassing site protections.
- No analytics or advertising trackers are installed.

## Privacy model
- `novaos_consent_v2`: essential privacy choice, one-year expiry, Path=/, SameSite=Lax, Secure on HTTPS.
- `novaos_preferences`: optional appearance/profile preferences, created only when preferences are accepted.
- Files, Notes, browser data and reminders stay in local browser storage.
- When cookies are blocked but local storage is available, the choice is stored in an encoded first-party fallback record. If both APIs are unavailable, consent is asked again on the next session.

## Browser model
- Versioned local state stores tabs, current URL, per-tab history/index, global history, bookmarks, downloads and search-engine selection.
- External addresses are normalized to HTTP/HTTPS; plain text is sent to the selected search engine; `nova://home` is the internal start page.
- Standard shortcuts include Ctrl/Cmd+L, Ctrl/Cmd+T, Ctrl/Cmd+W and Alt+Left/Right.

## QA and acceptance
- 14 Playwright verification groups pass.
- Inline JavaScript passes `node --check`.
- Covered: boot/sign-in, consent attributes, essential vs optional preferences, reset/removal, cookie-blocked fallback, browser tabs/navigation/bookmarks/export/keyboard shortcuts, Files, Notes, Calculator, Terminal, Settings, Reminders, Calendar, Music playback, Start menu search, animations, responsive layout and uncaught browser errors.
