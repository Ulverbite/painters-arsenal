# Design System — final release regression QA

**Date:** 2026-12-21 · **Version:** 1.0.0 · **Release candidate:** PR [#3](https://github.com/Ulverbite/painters-arsenal/pull/3), branch `design-system/component-audit`.

**Result: PASS — 24/24 automated test groups in Chromium, project-owner mobile QA confirmed on 21 December 2026.** The 1.0.0 promotion changes the documentation/version labels only. Production deployment is tracked in PR #3.

## Reproduce

Open the [pinned full regression suite](https://raw.githack.com/Ulverbite/painters-arsenal/621843b73928491236baee98b06cdd440a4ebbe1/painters-arsenal/design-system/release-qa.html) and select **Run regression suite**. It loads the actual application at runtime commit `c734a779d3dd86e3fa1a9e01756bd0808ded52b8`. GitHub blob SHAs for index.html, styles.css, analytics.js, privacy.html, tokens.css and fonts.css were verified identical to the release-candidate head `a1053eaa1d06fd962ef1deb35d904ba2eb3b3109` before the test-only commit. The isolated fixture substitutes Storage and confirm decisions, dispatches synthetic storage events, captures Blob and clipboard payloads and blocks analytics network execution by CSP. It never uses the production collection or real consent preferences.

## Automated result

| Group | Covered behaviour | Result |
| --- | --- | --- |
| 1–2 | Initial consent, pre-consent script gating, persisted Decline; reopen/Escape/focus restore | PASS |
| 3–5 | Simultaneous toast and consent, short-viewport long-message scrolling, persistent error, 3500ms information expiry | PASS |
| 6 | Backup bytes, cancelled and confirmed Restore | PASS |
| 7–8 | Partial collection app and Privacy notice responsive geometry, theme, fonts, typography | PASS |
| 9–10 | Unreadable data recovery, original raw download and preservation on reset/Restore | PASS |
| 11–13 | Simulated unavailable storage, unsaved conflict and consent write failures, withdrawal and cross-window consent | PASS |
| 14–15 | 60 unique alphabetical cards, collector-confirmed additions, empty state, checkbox/stepper bounds, remove-all cancellation/confirmation, computed totals | PASS |
| 16–17 | Search, artist and status filters, intersection, zero results, reload, keyboard tabs, Wanted Add, last-spare removal and focus restoration | PASS |
| 18 | Nickname sanitisation/persistence, spellcheck disabled, trade export metadata and both copy payloads | PASS |
| 19–20 | Trade JSON/pasted text/file/quoted messages, bidirectional matches, live updates, Clear, 9 invalid trade inputs plus malformed file | PASS |
| 21–22 | 6 invalid backup types and oversized file, legacy ID migration, clean simulated cross-window collection update | PASS |
| 23–24 | Empty/complete/max collection extremes, quantity limit and theme preference persistence | PASS |

No uncaught fixture application exceptions were reported.

### Responsive geometry matrix — 108 combinations

- 36: partial collection, 320/360/390/540/820/1280px × dark/light × Catalogue/Wanted & Spares/Compare.
- 54: empty, all 60 owned, and all 60 at the 999,999-copy validation ceiling × 320/390/1280px × both themes × three views.
- 10: actual simultaneous error + consent at 320×360/480/720, 390×850, 1280×850 × both themes.
- 8: Privacy notice at 320/390/820/1280px × both themes.
- Separate long-message overflow and keyboard tab-stop test.

No measured horizontal document/component overflow or feedback overlap within checked combinations. The feedback vertical gap is at least 12px; fonts and expected Privacy type sizes passed. Visual inspection included desktop light Compare with populated matches and narrow dark feedback; the earlier v0.11.0 inspection covered the 320px overlay and desktop Privacy page.

## Native browser smoke checks

On the disposable pinned preview, using a known test fixture (33/60 collected, 3 spare copies, 36 physical cards):

- Copy message and Copy list each copied the exact generated trade message to the actual browser clipboard and showed success; prior clipboard restored.
- Pasted synthetic peer JSON and obtained both expected matches: Purple Cloak (2 available), Alien Blue Armour (3 available). Clear removed comparison, not the collection.
- Previous v0.11.0 run: actual Backup download and native file-picker Restore plus confirmation returned the modified test collection to the exact original counts (33/60, 3, 36). Privacy deep-link focus and Escape focus restoration also passed.
- At the time of automated QA, GitHub PR was mergeable and draft; no combined commit status checks were reported for the pre-test head. This test is performed manually in a browser, not a CI gate.

## Release gate — mobile sign-off and deployment

- [x] Project-owner mobile QA: Andrej confirmed successful completion of the requested iPhone Brave/Safari checklist (tabs, search/filters, collection controls, nickname, copy/Compare, Backup/Restore, themes, Privacy settings) on 21 December 2026. This is owner-reported sign-off; separate per-browser/device logs were not supplied.
- [x] Promote the Design System documentation and version labels to 1.0.0, with the tested runtime unchanged.
- [ ] Merge PR #3 into `main` and verify the live app.
- [ ] Tag/release the merged commit.

**Additional coverage (not claimed as passed):** physical Android Chrome/Brave and desktop Safari/Firefox, if available, plus a dedicated accessibility audit. These are follow-up coverage, not results from the owner's reported mobile sign-off.

Device/browser and OS-level differences, actual safe-area on hardware, live telemetry delivery, and actual storage fault/race reproduction are **not** certified by the isolated Chromium suite. Network analytics delivery is intentionally excluded. No production data was modified.
