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

## Scope and next steps

The responsive review used Chromium and simulated viewports, not physical iOS/Android hardware. Full backup/restore workflows, file exports, native-browser cross-device behaviour, keyboard accessibility and exhaustive WCAG conformance remain separate acceptance checks. This is a foundation baseline for future components, not a claim that every hypothetical state or interaction has been exhaustively tested. No production deployment or PR merge was performed.
