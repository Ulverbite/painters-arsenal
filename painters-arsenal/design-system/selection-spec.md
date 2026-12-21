# Selection & Collection Controls — component specification

**Status:** approved and implemented on development branch (v0.8.0); not deployed. Scope: component audit A2 and B5–B7. [Interactive before/after review](selection-review.html) · [verified pinned preview](https://raw.githack.com/Ulverbite/painters-arsenal/a1f432d070a5510476d4876738ec444e8c350e66/painters-arsenal/design-system/selection-review.html).

*Historical milestone specification; current v1.0.0 release status and final validation are recorded in [release QA](release-qa.md).*

## 1. Effective v0.7.0 baseline

| Family | Desktop | Narrow/mobile | Other effective values |
| --- | --- | --- | --- |
| Tabs (.nav-tabs / .nav-tab) | 34px height; 16px horizontal padding; 13px Medium | 34px; 6px inline padding at ≤540px; 4px all sides with wrapping at ≤350px; 11px Medium at ≤540px | 6px tab radius, 8px group radius, 4px group padding; 4px gap / 2px at ≤540px |
| Filter Chips (.filter-chips / .chip / .dot) | 40px (effective override of 36px legacy); 12px horizontal padding | 40px; 8px horizontal padding at ≤540px; 2×2 layout ≤350px | 6px radius, 13px Medium; 7px status dot, 6px internal gap; group gap 8px / 6px mobile |
| Checkbox (.card-index input) | Native 17×17px indicator, accent-color state-owned | Same indicator; label is clickable but intrinsic height ~19px in demo | 8px label gap, 12px index text; checked follows total quantity >0 |
| Stepper (.stepper / .stepper-btn / .stepper-val) | 28×28px individual targets | 34×34px targets at ≤540px | 6px outer / 4px button radius, 2px wrapper padding and gap, 16px SVGs, 13px Semibold tabular number, 26px min number width; compact list has 38px min wrapper height |

Tabs: selected green, unselected secondary ink, hover foreground change, native keyboard focus. Filter chips: selected green (all variants), selected dot follows current text color; hover bg, selected-hover action-hover; single selection via aria-pressed. Checkbox: native checked/unchecked and keyboard; unchecking multiple copies asks confirmation. Stepper: hover when enabled; native disabled minus at 0 and plus at MAX=999999, keyboard focus. No dedicated pressed visual state. No disabled tabs or chips in product. No indeterminate checkbox use.

## 2. Approved shared contract

Reuse approved Button sizing aliases (32/40/44px); no new palette, radius or elevation tokens. Single selection and momentary pressed state must remain distinct. Preserve all original selection and quantity semantics.

| Family | Desktop (>820px, fine pointer) | Compact/touch (≤820px or coarse pointer) | Geometry / typography |
| --- | --- | --- | --- |
| Tabs | Min 40px; 12px inline padding (was 16px) | Min 44px; retain 6px narrow and 4px at ≤350px to fit navigation; wrap labels instead of shrinking | 13px Medium and original 11px ≤540px; radius 6px; group padding 4px, radius 8px, gaps as baseline |
| Filter Chips | 40px; 12px inline padding | 44px; 12px inline padding incl. narrow; wrap as needed, 2×2 at ≤350px | Radius 6px; 13px Medium; internal gap 6px, status dot 7px; group gap unchanged |
| Checkbox | Native 20×20px indicator; label min height 32px | 20×20px indicator; label min 44×44px | Native shape and checkmark; 8px gap to index, 12px Regular, state-owned accent; 4px rounded focus ring |
| Stepper | 32×32px buttons | 44×44px buttons | 16px SVG; 4px inner/6px outer radius; wrapper 2px padding/gaps; number 13px Semibold, tabular numerals, 26px min width + 2px inline padding; auto width for six digits |

The stepper's wrapper height including its border is 38px / 50px; the action targets are 32px / 44px respectively. Keep the 60px compact-row minimum where possible; allow content to grow vertically (48px+ targets and multiline text must fit without overlapping). Prevent the stepper from shrinking; let card title/artist wrap. Card footer may wrap at narrow two-column widths or unusually long quantities, retaining right alignment. No reducing type at 320px. Desktop labels should stay compact; do not make all controls 44px on desktop. A 40px stepper is not required in the present UI. The native checkbox appearance depends on browser/platform; do not draw a pseudo custom checkmark.

## 3. Interaction-state matrix

| State | Tabs | Filter Chips | Checkbox | Stepper |
| --- | --- | --- | --- | --- |
| Default | Group ctrl-bg, secondary ink | ctrl-bg, line-subtle, primary ink, status dot where applicable | Native unchecked; index muted | stepper-bg, primary ink |
| Hover | ctrl-hover + primary ink | ctrl-hover | Native hover; whole label pointer | ctrl-bg |
| Selected / Checked | action-bg / action-ink | action-bg / action-ink; dot currentColor | Native checked, state-owned accent | Not applicable; value represents current quantity |
| Selected-hover | action-hover / action-ink | action-hover / action-ink | Native | Not applicable |
| Pressed | translateY(1px), temporary | translateY(1px), temporary | Native press | translateY(1px) on enabled button |
| Focus-visible | 2px focus-ring outline, 3px offset | Same | 2px focus-ring stroke, 3px distance, 4px ring radius around native input | Same, on enabled button |
| Disabled | Not used | Not used | Native disabled reserved specimen; not a current app case | Native disabled at bounds; disabled-ink, no hover/press |

Checkbox focus uses a pointer-events-none 30×30px rounded ring on the label, shown only on native input keyboard focus; the native outline is retained as a fallback without :has() support, and forced-colors uses Highlight. No new green glow or colored shadow. Retain all status hues across themes. Focus ring must coexist with selected state. Use aria-selected for tabs, aria-pressed for the filter buttons, native checked/disabled attributes, and existing accessible names for checkbox and quantity controls. Retain existing tab keyboard roving focus (Left/Right/Home/End) and list focus restoration when application rerenders. No new application state or behavior. 

## 4. Review and QA

- Interactive review uses the actual v0.7.0 shared CSS and theme/font tokens at a pinned commit. Scoped CSS and isolated demo behavior; no production collection data, storage, app styles or JS changed.
- Chromium confirmed effective desktop sizes 34→40, 40→40, 17→20 and 28→32px, and proposed mobile 44px tabs, filters and stepper targets; 20px checkbox within 44px label. Existing mobile group padding and 320px 2×2 filter layout retained.
- Both 320px and 390px simulated specimens, both themes, current and proposal (eight layout cases): no measured horizontal overflow in nav/filter, catalogue card, card bottom, compact row or stepper with six-digit value. Captured light 320px and dark desktop views. Font loading verified.
- In the live proposed demo, ArrowRight changes tab, selecting Missing updates aria-pressed, decrement at MAX enables plus and updates badge, increment returns to MAX and disables plus. Demo is illustrative, not the actual tracker.
- Implementation: shared runtime classes and CSS tokens now use the approved geometry. Application HTML change is cache-busting stylesheet version only; all JS and collection logic unchanged. Simulated review does not certify actual device behavior.

## 5. Actual application QA

- 36 combinations (320/360/390/540/820/1280px × three views × dark/light). No measured horizontal overflow or size mismatch in header/nav, filters, cards, card footers, compact rows, steppers or trade workspace.
- Verified native 20px Checkbox, 44px mobile label, 30×30px focus ring with 4px corners and 2px themed stroke, in both themes. Focus is triggered by keyboard navigation only. Native appearance retained.
- Owned/Spares filters returned the single owned/spare QA card; ArrowRight moved Catalogue → Wanted & Spares; checking and unchecking a missing card restored zero quantity and disabled minus. Removing the last spare moved focus to the spare list; re-adding the spare restored test quantities. The six-digit limit is verified in the prior isolated layout specimen, not by importing a MAX quantity into the live app.
- [Actual application QA](https://raw.githack.com/Ulverbite/painters-arsenal/a1f432d070a5510476d4876738ec444e8c350e66/painters-arsenal/design-system/button-qa.html). Physical iOS/Android, multi-copy confirmation, maximum through actual restore, backup/restore and final post-component regression remain pending. No production deploy.

## Maintenance patch — unchecked checkbox surface (deployed in PR #5; historical)

The native unchecked paint appeared grey and inconsistent with the Input / Select / Textarea family. The actual native checkbox input and label remain intact; override only the unchecked, non-indeterminate visual state with field tokens in both themes.

| State | Visual treatment |
| --- | --- |
| Default unchecked | `--input-bg`, 1px solid `--checkbox-border`, `--radius-4`, `--shadow-inset` |
| Hover (unchecked, enabled) | `--ink-secondary` border |
| Focus (unchecked) | `--focus-ring` border; existing rounded focus-visible outline stays |
| Disabled unchecked (reserved) | `--ctrl-bg`, `--line-card`, no inset shadow |
| Checked / indeterminate | Original native appearance; existing `--state-owned` accent |
| Forced colors | Native appearance and system focus ring |

Use the existing dedicated checkbox-border token rather than the more subdued field-border token (`--line-card`) so the 20px indicator stays distinguishable on card surfaces. No new colors, sizes, shadows or radii. Keep the 20px indicator, 32px desktop / 44px touch label and 30px rounded focus-visible ring. No HTML, JavaScript, storage or interaction changes to the runtime component.

## Maintenance patch — standardized checked and unchecked appearance (unreleased)

Physical iOS Brave revealed the checked native checkbox uses a rounder outline and a different mark than the field-style unchecked control. Standardize both visual states without replacing the native checkbox input or changing label semantics, keyboard, collection interactions, data or storage.

| State | Shared visual contract |
| --- | --- |
| Unchecked | 20×20px; 4px radius; 1px solid `--checkbox-border`; `--input-bg` and `--shadow-inset` |
| Checked | Same geometry; `--state-owned` fill and 1px edge; 2px `--action-ink` check glyph (white on light theme green; dark on dark theme green); no inset shadow |
| Indeterminate (reserved) | Same owned fill/edge; centered 10×2px horizontal line in `--action-ink` |
| Hover (fine pointer) | Enabled unchecked: `--ink-secondary` edge; enabled checked/mixed: `--action-hover` fill/edge. No persistent touch-hover effect. |
| Focus | `--focus-ring` border and existing 30×30px, 2px, 4px radius focus-visible ring; explicit input outline fallback |
| Disabled (reserved) | `--ctrl-bg` fill, `--line-card` edge, no inset shadow; checked/mixed glyph uses `--disabled-ink` |
| Forced colors | Native appearance, native mark and system focus color; hide decorative glyph |

The check is a 7×11px rotated 2px CSS stroke on the adjacent label text's pseudo-element; the mixed mark is a 10×2px CSS stroke. Both are decorative and pointer-events-none, centered on the real checkbox. No generated text, asset, extra runtime markup, JS dependency or token is needed. The 20px indicator and 32px desktop / 44px touch label, 8px gap and all existing collection semantics remain unchanged. Use the [visual guide](style-guide.html#checkbox-title) to compare and operate the states. Historical review links continue to represent their pinned revisions.
