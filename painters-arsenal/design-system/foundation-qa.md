# Foundation visual QA — Painters Arsenal Design System v0.5.0

**Status:** Approved foundation baseline on the draft design-system branch. Production unchanged.

## Review links

- [Interactive app snapshot](https://htmlpreview.github.io/?https://github.com/Ulverbite/painters-arsenal/blob/238b1db47118e9ab7f8eb095b8cfcb132c4105bc/painters-arsenal/visual-qa.html) — actual app markup, embedded shared fonts/tokens/styles, eight selectable responsive viewports, Light/Dark toggle, isolated test collection and analytics blocked.
- [Self-contained visual style guide](https://htmlpreview.github.io/?https://github.com/Ulverbite/painters-arsenal/blob/0d0733dd50ad620ece9f4cbf4a6a03eaf8504eeb/painters-arsenal/style-guide-qa.html) — working theme toggle; colour and foreground examples, 4 Heading/6 Paragraph styles and weight variants, 12 spacing specimens, 3 corner radii, 3 shadows and representative interactive components.

## Foundation baseline

| Foundation | Agreed system |
| --- | --- |
| Colours | Shared semantic foreground, surface, status and action tokens in Light/Dark |
| Typography | Space Grotesk Heading 28/18/16/14px, 24px exception for mobile statistics; Plus Jakarta Sans Paragraph 16/14/13/12/11/10px and weights 400/500/600/700 |
| Spacing | 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64px; responsive role aliases |
| Corner radius | 4, 6, 8px; 50% circle geometry exception |
| Elevation | Surface, Overlay, Inset; no coloured glow |

## Responsive visual matrix

All three views (Catalogue, Wanted & Spares, Compare trades) were inspected in each width and theme. Checks included no measured horizontal page/component overflow, actual embedded fonts loaded, expected tab/theme, sampled heading/stat/input sizes and sampled radius values; owned and missing cards use the same shadow, active navigation has no shadow, and overlay effects match.

| Simulated viewport | Catalogue (Dark/Light) | Wanted & Spares (Dark/Light) | Compare trades (Dark/Light) |
| ---: | --- | --- | --- |
| 320px | Pass / Pass | Pass / Pass | Pass / Pass |
| 360px | Pass / Pass | Pass / Pass | Pass / Pass |
| 390px | Pass / Pass | Pass / Pass | Pass / Pass |
| 430px | Pass / Pass | Pass / Pass | Pass / Pass |
| 540px | Pass / Pass | Pass / Pass | Pass / Pass |
| 820px | Pass / Pass | Pass / Pass | Pass / Pass |
| 1024px | Pass / Pass | Pass / Pass | Pass / Pass |
| 1280px | Pass / Pass | Pass / Pass | Pass / Pass |

**48/48 combinations passed the measured checks.**

## Additional verification

- Catalogue test fixture with owned, missing and spare quantities; search for Blue at 320px returned matching cards. Focus outline remains visible.
- Compare trades: pasted an example with Basic Eyes as a spare and Alien Blue Armour as wanted. Both directions returned one match; checked populated panels at 1280px in Light and 320px in Dark without measured overflow. Import confirmation toast reported the collection unchanged. Cleared the temporary trade example afterward.
- Style guide: both themes loaded the actual font families; all displayed token values resolved; all 12 spacing widths, 3 radius samples and 3 shadow samples matched the CSS. No measured horizontal page overflow at the desktop browser width.
- Previous shadow proposal additionally visually checked the analytics panel in desktop Dark and mobile Light. The final CSS uses its approved overlay value for both the panel and toast.

## Backup / Restore functional QA — 20 December 2026

[Run the repeatable isolated QA tests](https://htmlpreview.github.io/?https://github.com/Ulverbite/painters-arsenal/blob/16144d29c5c19f08fdb94dbdbe18fe75adedef6e/painters-arsenal/backup-qa.html). The harness uses the v0.5.0 draft app (source blob `db27860302bcb865f66463aea87f73f0d08941a0`) with a separate collection, collector-name and theme storage namespace and the analytics script removed. It is committed only on the QA branch, not in the production app. The automated test drives the original Backup click handler and Restore file input change handler; it captures the JSON Blob and simulates file selection and confirmation at the browser boundary.

**Automated Chromium regression: 21 passed / 0 failed.**

| Check | Result |
| --- | --- |
| Seed collection and all summary metrics | Pass |
| JSON Blob: type, version, exact counts, timestamp, optional nickname, filename | Pass |
| Repeated backups have unique filenames and identical counts | Pass |
| Change collection, cancel restore, confirmed round trip | Pass (3 checks) |
| Reload from saved data; keep local nickname and theme | Pass |
| Malformed JSON, wrong type/version, unknown card ID | Pass (4 checks) |
| Negative, fractional, string, >999999 and null copy counts | Pass (5 checks) |
| File >1 MB | Pass |
| Empty backup: confirmation then empty collection | Pass |
| Zero count normalization and maximum valid count | Pass |
| Legacy purple/pale skin ID mapping and maximum of aliases | Pass |
| Preserve unreadable original during recovery; cancel does not replace it; no invalid backup | Pass |

**Additional actual browser file round trip: Pass.** In standalone QA preview, downloaded a JSON file using the real Backup control, added one copy of Alien Blue Armour, selected the previously downloaded file via the real Restore file chooser, and accepted the browser's real confirmation. The summary returned from 3 collected / 57 missing / 4 spares / 7 physical cards to 3 collected / 57 missing / 3 spares / 6 physical cards. Reloaded the page and confirmed those restored stats persist. The initial download attempt within the responsive iframe preview timed out; the standalone preview worked and produced the file.

**Physical iPhone acceptance: Pass (owner-confirmed, 20 December 2026).** The project owner manually tested Backup and Restore on an iPhone using the isolated QA preview and confirmed both work. [Alternative isolated QA preview](https://raw.githack.com/Ulverbite/painters-arsenal/16144d29c5c19f08fdb94dbdbe18fe75adedef6e/painters-arsenal/backup-qa.html). This supplements, but does not replace, desktop Chromium and automated tests.

Backup exports collection quantities, schema version, timestamp and optional collector-name metadata. Restore replaces **collection counts**, not local nickname, theme, analytics preference, or trade data. Validation runs before replacement. No production storage was accessed.

## Scope and next steps

The responsive review used Chromium and simulated viewports, not physical iOS/Android hardware. Backup/Restore and a real Chromium file round trip passed as documented above. Physical iPhone Backup/Restore was manually accepted by the project owner. Physical Android, other native browsers, keyboard accessibility and exhaustive WCAG conformance remain separate acceptance checks. This is a foundation baseline for future components, not a claim that every hypothetical state or interaction has been exhaustively tested. The owner approved merging the reviewed v0.5.0 foundation to main after the iPhone check.
