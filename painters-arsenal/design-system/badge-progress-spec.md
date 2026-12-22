# Badges & Progress Indicators — component specification

**Status:** v0.9.0 approved and implemented on the development branch, 20 December 2026. Scope: component audit C2, C4, C5, with C1 summary context and D5 match counts. [Interactive before/after review](badge-progress-review.html) · [Verified pinned preview](https://raw.githack.com/Ulverbite/painters-arsenal/2601ec692338aca8235407f31014f3f63ad3cab3/painters-arsenal/design-system/badge-progress-review.html).

*Historical milestone specification; current v1.0.0 release status and final validation are recorded in [release QA](release-qa.md).*

## 1. Effective v0.8.0 baseline

| Component | Effective geometry | Typography and colour | Semantics / states |
| --- | --- | --- | --- |
| Status badge (.status-pill) | 22px height, 8px inline padding, 4px radius, 4px internal gap | Plus Jakarta Sans 11px Semibold; status foreground + corresponding subtle tinted surface | Missing (0); Owned (1); +N spare(s) (2+, N=total−1). Noninteractive; no disabled/hover/pressed |
| Count badge (.tab-badge) | Intrinsic height (~18px standalone / ~21px in panel heading in verified example), 2px block/6px inline padding, 4px radius | Inherits Space Grotesk from panel title, 11px Semibold, tabular figures, ctrl-bg / ink-secondary | Neutral distinct card type count in Wanted & Spares; bare green count in Compare. No interaction. Legacy selected-nav badge rule unused |
| Status dot (.dot) | 7×7px circle | state-owned, state-missing, state-spare-dot; selected filters use currentColor | Supporting status cue always paired with text in current UI. Noninteractive |
| Progress ring (.progress-ring-wrap / .progress-ring) | 52px desktop; 38px ≤540px; 28px ≤350px; 56-unit SVG viewbox, radius 22 units, stroke 5 units, round cap, starts at top | line-card track / state-owned fill; no shadow | 0%, partial, 100%; 450ms transition, existing reduced-motion override; visually redundant with percentage and aria-hidden |
| Summary stat (context) | Card radius 8px, existing responsive padding and 2×2 narrow grid | Space Grotesk 28px Bold desktop / 24px compact; 16px denominator, 13px label, 11px physical total; missing red, spares and completion primary | Live read-only statistics. Collection progress counts distinct owned cards, not physical copies or spares |
| Trade match pill (adjacent, excluded) | 6px block/12px inline padding, 6px radius, text 13px | ctrl-bg / ink-primary | Noninteractive card name + matching quantity; different from both neutral count and semantic status badges |

## 2. Approved badge and status-dot contract

| Property | Status badge | Count badge | Status dot |
| --- | --- | --- | --- |
| Min height | 24px | 24px | 8px |
| Min width | Auto | 24px | 8px |
| Padding inline | 8px | 6px | 0 |
| Radius | 4px | 4px | 50% |
| Typography | Plus Jakarta Sans 12px Semibold | Plus Jakarta Sans 12px Semibold, tabular numbers | None |
| Surface / ink | Existing state tinted surface / existing state foreground | ctrl-bg / ink-secondary | Existing semantic state; selected filter follows action ink |
| Interaction | None | None | None |

Use min-height (not fixed height) and width that grows to fit all content. Center content; line-height 1.25, preserve existing status labels and quantities exactly including singular/plural. Count badge should always be neutral including 0, not change color with data; align count style across Wanted & Spares and both Compare headings while preserving existing green match labels. Keep match chips, result count and summary stat values separate; they are not badges. A status dot is an accompanying cue, not a clickable object; retain text label and selected filter aria-pressed. Do not invent Success/Error/Warning or notification badge variants that the current product does not use. No new shadow or color.

Calculated text contrast against actual badge surfaces (dark alpha colors composited over bg-surface; ratio rounded to two decimals):

| Token pair | Light | Dark |
| --- | ---: | ---: |
| state-owned / state-owned-bg | 4.77:1 | 7.51:1 |
| state-missing / state-missing-bg | 5.67:1 | 4.55:1 |
| state-spare / state-spare-bg | 5.85:1 | 7.06:1 |
| ink-secondary / ctrl-bg | 5.29:1 | 5.33:1 |

Dark missing is close to 4.5:1; do not lower text contrast or change underlying surface without rechecking. These are pair-specific calculations, not a whole-app accessibility certification.

## 3. Progress ring contract

| Viewport | Current outer square | Approved outer square |
| --- | ---: | ---: |
| Desktop (>540px) | 52px | 48px |
| Mobile (351–540px) | 38px | 40px |
| Narrow (≤350px) | 28px | 28px |

Reuse geometry (SVG viewBox 0 0 56 56, center 28/28, radius 22, stroke width 5 SVG units, rounded stroke start at top). The stroke scales proportionally with rendered size; 48/40/28px are the SVG wrapper sizes, not an outer painted circle diameter. Keep line-card track and state-owned fill, no glow. 0% should display only the track: preview explicitly hides fill when owned is zero; implementation reflects zero in the presentation-only data-empty attribute on the fill; the collection/percentage algorithm is unchanged. 100% fills the ring; partial scales to exact owned/catalogue ratio; shown percentage continues to round normally. Preserve original transition and reduced-motion behavior. No interaction or invented loading state. Keep accessible text label/percentage with ring aria-hidden. Stats 28/24px type remains unchanged; allow long statistics to wrap rather than shrink if needed. No new progress bar until a real use case exists.

## 4. Archived proposal QA & implementation guardrails

- Review uses actual v0.8.0 tokens and shared CSS, proposed styles scoped to review; no production CSS or JavaScript changed.
- Chromium measured 22→24px status, 11→12px text, 7→8px dot, neutral count 24px min height/width, ring 52→48 desktop, 38→40 at 390px, original 28px at 320px. Original fonts loaded.
- Interactive example changes owned count 0–60; pressed 0, 55, 100% in both themes at simulated 320/390px. 12 combinations, each before and after (24 specimens). No measured horizontal overflow in tested cards, headings, badge, summary grid or progress layout. Proposal 0% fill hidden; current and proposed 100% full ring. Tested six-digit spare badge and quantity with long title, 60 in narrow panel/compare header.
- Static mobile example intentionally stress-tests badge separately from the sample collection statistics; quantity and Copy list actions illustrative. The review does not certify the actual application or physical-device behavior. Very large total collection values, filled Compare results and actual layout/feature regression remain to verify after implementation.
- Implementation preserves collection, storage, trade and backup/restore behavior. No deployment until final approval.

## 5. Implemented contract and QA

- Runtime tokens: `--badge-height` (24px), `--status-dot-size` (8px), `--progress-ring-size` (48/40/28px). Shared `.status-pill` and `.count-badge`; the former `.tab-badge` runtime class is replaced, including matching count markup. Both badge families use 12px Semibold Plus Jakarta Sans, radius 4px; count badge neutral, tabular, 24px minimum width. Existing colours preserved. The SVG fill uses `data-empty` to avoid a dot at 0%. The sole runtime JS refinement sets the presentation attribute in `renderStats()`, without changing calculation or persistence. Long stat text may wrap (not shrink), and panel titles can wrap at narrow widths.
- [Actual development app preview](https://raw.githack.com/Ulverbite/painters-arsenal/6e4d92275c8343046315d7eaca4c56452643da54/painters-arsenal/design-system/button-qa.html) — verified Chromium with original fonts, isolated test data. 36 viewport/theme/view combinations at 320/360/390/540/820/1280px × dark/light × Catalogue/Wanted & Spares/Compare trades. At 55% (33/60 owned, 3 spare, 36 physical), both Compare directions populated (1 matched title each). Measured expected badge sizes and dot/ring geometry, no document or checked component horizontal overflow.
- Restored empty fixture: 0%, fill hidden, track remains. Restored maximum fixture: 60/60, 59,999,880 spares, 59,999,940 physical, 100%; 18 additional combinations at 320/390/1280px in both themes and three views with no measured overflow. Max badge measured 24px high at 320px. Backup/Restore logic remains unchanged; actual Restore with isolated fixtures passed. Physical-device, full accessibility, and final feature regression remain before release. Reduced-motion rule retained; not separately retested.

### Follow-up — 22 December 2026

Compare match counts are no longer rendered as count badges. They reuse the existing `.stat-value` statistic style, 28px Bold / 24px at ≤540px, as documented in [the composite specification](composite-spec.md). Count badges in Wanted & Spares are unchanged. Historical review and QA above remain as originally recorded.
