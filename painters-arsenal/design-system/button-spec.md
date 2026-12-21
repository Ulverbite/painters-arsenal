# Buttons, Icon Buttons & Links — component specification

**Status:** approved; implemented in development PR #3, not deployed. **Baseline:** v0.5.0 plus nickname hotfix. **Scope:** component audit A3–A5. The 32 / 40 / 44px sizing and 12 / 12 / 16px padding, variants and interaction states are approved.

*Historical milestone specification; current v1.0.0 release status and final validation are recorded in [release QA](release-qa.md).*

[Interactive review](button-review.html) · [Pinned browser preview](https://raw.githack.com/Ulverbite/painters-arsenal/c15736eb885f314b8f841d8207e413cca2f47f37/painters-arsenal/design-system/button-review.html) · [Component audit](component-audit.md)

## 1. Existing implementation

| Existing style | Effective variant | Current usage |
| --- | --- | --- |
| `.btn-white` / `.btn-dark` | Filled primary; both resolve to the same semantic colours | Copy message; Compare; legacy dark alias retained in CSS |
| `.btn-outline` / `.btn-dark-subtle` | Secondary control surface; both resolve to the same effective colours | Backup, Restore, Copy list, Export/Import trade JSON, Clear, Add, recovery, both analytics choices |
| `.theme-toggle` | Secondary icon-only button; transparent default border, brand-colour sun/moon | Theme switch, aria-pressed reflects theme |
| `.creator-links a` | External text link with trailing icon | Attribution links |
| `.app-footer a` | Underlined inline link | Footer links |
| `.privacy-settings-link` | Underlined text button | Open privacy settings; aria-expanded |

38px is the standard height of .btn; the compact-row Add is already 40px; analytics choices have a 44px minimum height and allow wrapping. Theme button is 38x38px. Current text is 13px medium (12px mobile header exception). Leading icon 16px, gap 6px, ordinary padding 12px, radius 6px. Header pads 8px at <=540px and 6px <=360px; mobile icons/labels follow the existing responsive breakpoints. General pressed state uses 1px downward transform; focus-visible uses 2px outline with 3px offset. No custom general disabled or loading style currently used by these buttons. Quantity stepper controls are separate (B7), not migrated here.

## 2. Approved architecture

Retain the base button and consolidate variants into **Primary** and **Secondary**; a square **Icon Button** reuses the secondary treatment with the existing theme-switch presentation. A reusable inline **Text Button** acts in place; Link is a semantic anchor for navigation, with Inline and External appearances. Implementation names: `.btn-primary`, `.btn-secondary`, `.btn-icon`, `.btn-sm`, `.btn-md`, `.btn-lg`; implemented as shared component classes. No new tertiary, destructive or loading variant without a real use case. Existing deletion/recovery confirmations remain intact.

| Size | Minimum height | Horizontal padding | Text | Icon-only footprint | Use |
| --- | ---: | ---: | --- | --- | --- |
| Small (S) | 32px | 12px | 13px / 500 | 32 x 32px | Future dense UI; no existing action assigned |
| Medium (M) | 40px | 12px | 13px / 500 | 40 x 40px | Default; align with existing filter/input and Add height |
| Large (L) | 44px | 16px | 13px / 500 | 44 x 44px | Touch-oriented actions or roomier layout; existing consent choices retain equal emphasis and 44px minimum |

Small and Medium share 12px horizontal padding for comfortable label spacing. All sizes retain Plus Jakarta Sans, 6px radius, 16px functional icons (1.5px stroke, plus/minus 2px), 6px leading icon gap, no elevation. Icon-only controls have zero horizontal padding and an accessible name; the theme toggle remains aria-pressed rather than acquiring a primary fill. Keep the 12px compact header text only where the already-approved responsive exception applies. Retain the <=350px header reflow and spacing; do not make current controls Small just to fit. Consent keeps 8px padding and wraps height upwards rather than clipping. Semantic size tokens: `--button-height-sm: 32px`, `--button-height-md: var(--control-height)`, `--button-height-lg: 44px`; defined in runtime tokens; do not use spacing tokens as height tokens.

## 3. Interaction-state contract

| State | Primary | Secondary | Icon Button |
| --- | --- | --- | --- |
| Default | action-bg / action-ink; matching border | ctrl-bg / ink-primary; line-card border | ctrl-bg / brand-mark; transparent border |
| Hover | action-hover / action-ink | ctrl-hover / ink-primary; border-strong | ctrl-hover / brand-mark; border-strong |
| Pressed | Hover fill on pointer press; translateY(1px) | Hover fill on pointer press; translateY(1px) | Same momentary treatment; distinct from persistent theme selection |
| Focus-visible | 2px focus-ring outline, 3px offset | same | same |
| Disabled | input-bg / ink-secondary; line-card border | same | same; muted icon |

Use native disabled attributes where there is an unavailable action; no hover/pressed transform or activation. Keep text readable rather than using extremely low opacity. Disabled restyles do not imply that any existing app action should become disabled. Do not invent a loading state for synchronous local workflows. Prefer `aria-pressed` for toggle buttons only; keep aria-expanded for privacy settings. Preserve keyboard activation, focus visibility and reduced-motion handling. Pressed is momentary; selected represents persistent state. For keyboard activation without pointer hover, the same translate treatment is used; static matrix shows pointer-pressed example.

| Key token | Light | Dark |
| --- | --- | --- |
| action-bg | #007a52 | #00e599 |
| action-hover | #006342 | #35efb0 |
| action-ink | #ffffff | #0e1116 |
| ctrl-bg | #e9eff4 | #1f2733 |
| ctrl-hover | #dce7ef | #2b3544 |
| ink-primary | #182431 | #f1f5f9 |
| line-card | #d1dce5 | #2b3544 |
| border-strong | #8195a9 | #415066 |
| input-bg (disabled) | #f8fafc | #12171e |
| ink-secondary (disabled) | #52637a | #8b9bb4 |
| focus-ring | #007a52 | #00e599 |

No new theme colour tokens. Further accessibility review is required for subtle secondary boundary contrast against surfaces and touch target sizes; this proposal intentionally preserves approved colour foundations.

## 4. Links and text actions

Inline links remain underlined with inherited text colour; external attribution links keep 13px medium text, trailing 12px external-link icon, 4px gap and underline on hover. Common hover foreground is brand-mark; all use the same keyboard focus-visible outline. Text Button matches inline link visually but stays a native button: privacy settings must retain its disclosure semantics. Links do not receive a fake disabled state, pressed animation or additional visited treatment.

## 5. Migration and acceptance

- Map the existing aliases to two semantic variants. Update shared styles, application markup (including generated Add controls), guide specimens and documentation together; remove obsolete selectors only after verifying all references.
- Standard 38px -> 40px; compact row and analytics remain 40px and 44px minimum. Header theme switch becomes 40px square; preserve visible Backup/Restore and existing narrow layout.
- Verify all three sizes and focus states in themes on desktop, 1024/820/390/360/320px, including long labels, keyboard, touch and analytics wrapping. Check all real Backup/Restore, trade, add and recovery actions without changing underlying logic. Ensure disabled styles are only applied to explicitly disabled elements.
- Source implementation and tokens are on the development branch; production deployment remains pending review. Future JS refactoring remains outside this component proposal.

**Preview check:** Desktop Chromium 1363px viewport; measured 32, 40 and 44px heights and corresponding square icon widths for all three proposed sizes; 13px type and 6px radius; light and dark token colors rendered; keyboard Enter on Small primary activated the isolated demo and showed focus-visible outline; native disabled sample was disabled. Both consent choices measured 44px. Fixed-width 320px compact header specimens had no internal overflow in the tested themes. This is not a production app or physical mobile-device regression test. The forced states in the matrix are static visual examples; live buttons exercise actual interaction.

**Development implementation QA (20 December 2026):** [Actual app QA harness](https://raw.githack.com/Ulverbite/painters-arsenal/cc623c13c3d3cb21324d600017dff9fd063ad92b/painters-arsenal/design-system/button-qa.html). Chromium iframe widths 320, 390, 820 and 1280px × dark/light × Catalogue, Wanted & Spares, Compare trades = 24 combinations. No measured document/header overflow or clipped header buttons; all header controls measured 40px, icon 40×40px, visible primary buttons 40px. Generated Add 40px, clicked on a disposable test card and restored baseline; invalid Compare returned error toast; Copy message reported copied; Privacy settings expanded panel and both equally prominent consent buttons measured 44px. Decline tested. Backup button was clicked but the browser download event timed out inside the iframe, so actual downloaded file is unverified. Restore not repeated. The only application JS change is generated Add's semantic CSS class; backup, restore, persistence, consent and trade logic remain unchanged. Physical mobile QA and contrast/touch-target audit still pending.
