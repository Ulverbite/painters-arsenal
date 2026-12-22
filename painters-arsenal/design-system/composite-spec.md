# Composite Components — v0.10.0

**Status:** approved and implemented on the development branch, 21 December 2026. Original v0.9.0 baseline: `3fc558b1e0b5e8abb0996aa99fff7dc1960dc990`. [Interactive before/after review](composite-review.html) uses the frozen baseline CSS and review-only overrides inside actual-width iframes; it never accesses collection storage. The fixtures are representative (lists show selected rows).

*Historical milestone specification; current v1.0.0 release status and final validation are recorded in [release QA](release-qa.md).*

## 1. Baseline effective inventory

Values below are effective source-cascade values, not superseded declarations. All large surfaces already use `bg-surface`, 1px `line-card`, radius 8 and `shadow-surface` (owned recipe border is a semantic state); compact rows and match chips use radius 6 without elevation.

| Component | Current anatomy / effective sizing | Variants / interactions |
| --- | --- | --- |
| Stat Card (.stat-card) | Label P3 Medium 13; value H1 Bold 28 / compact 24 at ≤540; denominator 16; physical total P5 11; 6px metadata gap; card-padding 20/16/12 (desktop / ≤1100 / ≤360), outer content gap 16 / 4 at ≤540; ring 48/40/28; rows vertically centered | Collected, missing, spares, completion. 0 / intermediate / full; read-only. Missing value uses missing colour; other values primary. At ≤350 completion reflows in three rows. |
| Recipe Card (.recipe-card) | Title H4 Semibold 14, artist P4 Regular 12, 4px gap; 24px badge; header/footer gap 16, controls gap 8; card-padding 20/16/12; minimum 112px; title block min-width 90px; top and footer wrap | Missing (0); Owned (1); Spare (2+); owned border for both owned variants. Missing border strengthens on hover, owned border does not change. Only checkbox and stepper are interactive. |
| Surface Panel (.surface-panel) | 20px vertical / 24px horizontal; 16px all sides ≤540; header H3 Semibold 16 + status dot/count; optional 40px action; 12px header gap and divider inset, 16px to content; min header 53px; list gap 8 and max-height 520px, scrollable | Wanted / Spares; optional copy action; 0 / one / many rows. Not clickable. |
| Compact Row (.compact-row) | Title P3 Medium 13 / artist P4 Regular 12; 8px vertical / 12px horizontal padding; 12px horizontal gap; min-height 60px; page surface; Add button or stepper | Wanted with Add, Spare with stepper and spare amount. Only nested controls interactive; rerender restores existing focus. Stepper outer height is 38/50px so row minima can differ on touch. |
| Trade Box (.trade-box) | 20px all sides, 16px ≤540; H2 Semibold 18; content stack 16px gap; field subgroups 6px; actions wrap with 8px gap | Share (nickname/read-only textarea/Copy/Export), Compare (identity/editable input/Compare/Import/Clear). Existing native and control states. No panel hover. |
| Trade Match (.match-card / .match-chip) | 20px all sides, 16px ≤540; green P3 Medium 13 match label + neutral count; 12px to content; list gap 8px; chips P3 13, 6×12 padding, 6 radius; empty P2 14 | Receive / give; no trader yet, imported no matches, one/many matches. Passive labels/chips with name and quantity; no selected or hover variant. |
| Empty State (.empty-state / .match-empty) | 14px secondary. Catalogue/list: centered, 32px vertical / 16px horizontal; match: inline, no extra padding | No matching recipe cards / no spare copies / no missing cards / not loaded / loaded no matches. Context-specific text; no action unless already provided by surrounding controls. |

Shared layout: Catalogue and overview use responsive foundation grid and existing gutter. Split, trade and match grids have 20px gaps; trade workspace alone changes to 12px ≤540. Split/trade/match stack at ≤820px.

## 2. Approved common contract

Do not introduce a typography size outside the approved scale or change colors, radii, elevation, button/field/badge/stepper geometry or state semantics. One intentional hierarchy change maps Trade Match headings from P3 13px Medium to the already approved H3 16px Semibold (Space Grotesk); existing state-owned foreground remains. No new size, radius, shadow or color primitive.

| Layout property | Approved |
| --- | --- |
| Collection cards (Stat / Recipe) | Retain foundation card-padding: 20px >1100, 16px 361–1100, 12px ≤360; shared radius 8 / border / surface elevation. |
| Workspace panels (Surface / Trade Box / Match) | Consistent all-side 24px >1100, 20px 541–1100, 16px ≤540. Alias `--panel-padding` selects existing space tokens. |
| Split, trade and match grids | 20px gap >820, 12px ≤820; equal minmax(0,1fr) columns then stack at ≤820. Alias `--panel-gap`. No extra outer container background or padding. |
| Panel anatomy | Optional header, content region, optional actions. H3 for list and match heading (16px), H2 for trade task title (18px); heading semantics follow existing DOM. Title/count/action can wrap rather than clip. Header divider remains only on collection lists. 12px header gap/inset, 16px content separation, trade content stack 16px, match header-to-chips 12px. |
| Compact Row | Radius 6, page surface, 8px block / 12px inline, 12px gap, grow with content; minimum 60px desktop, 66px small/coarse to fit 50px outer stepper + 16px padding. Derive minimum using existing button/stepper sizing and padding; 1px border remains geometry, not spacing token. |
| Empty State | P2 Regular 14, line-height 1.5, secondary colour. Centered block 32×16px or inline match variant (0 additional padding). No new illustration, card, action or message. |

### Component-specific refinements

- Stat Card: top-align the label/value stacks in a shared grid row, vertically center the existing completion ring. Preserve the narrow ≤350 layout; allow large numeric values to wrap, never shrink.
- Recipe Card: preserve 16px separation between header/footer, 4px title-to-artist, 8px header/footer control gap, the current 112px minimum (layout guardrail, not spacing scale), grid stretch and border state. Let the title block use an adaptive 12ch flex basis and wrap long/unbroken names. Badge keeps its full content and right alignment when it wraps. No whole-card click/pressed/focus.
- Surface Panel: replace unexplained 53px minimum header with calculated Medium button height + 12px inset + 1px separator. Allow content to grow and action to wrap right-aligned so heading and neutral count can remain together. Keep list max-height 520px (scroll-region constraint, not spacing primitive).
- Compact Row: info grows from a content-based 12ch basis; stepper/Add never compress; wrap the action to the right of a second line when required. The row is a content-sized flex item (`flex: 0 0 auto`) so scrollable lists cannot shrink wrapped controls into adjacent rows. Short rows share minimum rhythm, long rows expand; exact alignment is not forced across unrelated content. No whole-row hover or click.
- Trade Box: shared panel padding and gaps; retain existing control identities and labels. Action clusters may wrap; no invented busy state or sticky footer.
- Trade Match: title 16px H3, 8px label/count gap, wrap long content; chips remain noninteractive and fit within panel width. Match count measures distinct titles, not quantities.
- Empty State: existing exact messages remain intact, contextual distinction between before import and loaded-but-no-matches, center only in Catalogue/Wanted & Spares. No artificial success or error variant.

## 3. Responsive and interaction checks

Review typical, empty, complete and stress fixtures in both themes and at 320, 390, 540, 820 and 1280px in the visual review. Stress fixture uses 59/60 distinct owned titles at 999999 copies per owned title, exceptionally long title/artist, a 6-digit spare badge and stepper, long match names, counts 0 / 1 / 59 / 60. All quantities are illustrative, no user collection. Use the existing application controls and no fake runtime interactions in the review.

The approved contract is implemented in shared runtime CSS and aliases. IDs, semantics, focus recovery, native confirmation, read-only vs editable state, storage/trade logic are retained. The final implementation QA is recorded in section 5.

## 4. Archived proposal preview QA (not the runtime app)

- [Verified interactive before/after preview](https://raw.githack.com/Ulverbite/painters-arsenal/5f9e9d32b2168aa192d720778935cf24426ab890/painters-arsenal/design-system/composite-review.html) uses pinned v0.9.0 stylesheet, fonts and semantic tokens. All four scenarios (typical, empty, complete, stress) × both themes × 320/390/540/820/1280px × current/proposed were measured: 80 specimens. All proposed cases had the expected width/theme/scenario, panel padding and 16px match heading; fonts loaded. No measured horizontal overflow in document or checked component bounds on either side. At 320px with the stress fixture, the first compact row was 233px high in current and 140px high proposed (40% reduction); the proposed action reflows beneath the long title/artist, and count stays with the panel heading when its Copy action wraps. Dark and light stress views inspected visually.
- Preview is not an app regression or accessibility certification; action controls are illustrative. This historical preview did not change runtime CSS/JS; the subsequent actual app implementation and QA are recorded below.

## 5. Approved runtime implementation and QA — 21 December 2026

Implemented in shared runtime token and component CSS on the development branch. [Verified actual-app viewport preview](https://raw.githack.com/Ulverbite/painters-arsenal/9f8c3dc50d238b2edc5905a58b17da872752ef66/painters-arsenal/design-system/button-qa.html) pins the final runtime correction. Application markup and JavaScript are unchanged except stylesheet cache-version links; no production merge.

- Visual and geometry checks: 60 initial actual-app combinations: partial collection at 320/360/390/540/820/1280px × dark/light × all three views (36); maximum quantities at 320/390/1280px × themes × views (18); empty collection at 320px × themes × views (6). No measured horizontal overflow in the checked app/components; fonts loaded. Simulated Chromium.
- Found and corrected a vertical overlap in long scrollable lists at 320px: wrapped rows could shrink to 66px while children required more height. The compact row is now a content-sized flex item (`flex: 0 0 auto`); the first wrapped wanted row grows to 99px, with its action inside the row. Repeated all 36 partial-collection viewport/theme/view combinations after the correction: no horizontal overflow or overlapping/clipped compact rows. Desktop stat text has a natural ~2px font ink overhang within the card, with no clipping or child collision.
- Functional browser QA with disposable fixtures: actual Backup/Restore round-trip after mutations restored 33/60 owned, 3 spare copies, 36 physical cards and 55% completion; empty and maximum-quantity Restore and cross-tab synchronization checked. Search no-results and missing filters, keyboard Add and last-spare removal/focus recovery, copy-list and copy-message clipboard contents, Compare in both directions, live match update and Clear passed.
- Native Backup download was verified directly in the app rather than inside the iframe harness. Physical iPhone/Android/Safari/Brave and final release QA remain pending; this is not an accessibility certification.

### Follow-up — Compare match count hierarchy (22 December 2026)

Both directional match counts now reuse `.stat-value` from Collected: Space Grotesk Bold, 28px / 24px at ≤540px, line-height 1.15, −0.02em tracking, tabular figures and primary ink, without a badge background. Preserve right alignment, 16px green labels, 8px header gap and distinct-title count semantics. Allow the label and count to wrap at narrow widths. This supersedes the neutral-badge treatment for match counts only; Wanted & Spares retains count badges. No calculation, data or trade-format changes.


### 2026-12-22 — Trade panel alignment

- Share and Compare use matching nickname and message field groups; remove the redundant nickname helper. The trader import hint/export date stays dynamic and uses the same P3 13px Medium primary `.field-label` style as the read-only trade message label.
- At widths above 820px, CSS subgrid synchronizes six rows: heading, nickname label, nickname control, message label, textarea and actions. The trader identity has a 44px minimum height (field-lg token). Long labels/names and wrapped actions can grow without moving corresponding rows out of alignment. Browsers without subgrid use a flex fallback.
- At 820px and below, panels stack and size independently. Existing button sizes, field states, textarea resizing, trade data and storage behavior remain unchanged.
