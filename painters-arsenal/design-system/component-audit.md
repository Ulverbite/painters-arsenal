# Component & interaction-state audit — Painters Arsenal

**Status:** source inventory against production v0.5.0 plus the nickname patch. Button, Icon Button, Link, Input, Select, Textarea, Tabs, Filter Chips, Checkbox, Quantity Stepper, Badges & Progress Indicators, Composite Components and Feedback & System Components changes are approved and implemented on the development branch. All 30 inventoried families have been reviewed; final release and physical-device regression remain. **Review date:** 21 December 2026.

Sources: [application markup and render functions](../index.html), [shared CSS](../styles.css), [tokens](tokens.css), [analytics UI controller](../analytics.js), [existing style guide](style-guide.html), [Privacy notice](../privacy.html). Production tracker baseline: merge commit `1417ab3f46f8d51488feab2aed789a840ce4a958`. [Interactive component audit](component-audit.html) uses the same CSS and tokens with isolated, illustrative data; it does not read or write collection storage or send analytics.

## How to read this inventory

- **Variant:** intentional reusable appearance or structure.
- **Interaction state:** Default, Hover, Pressed, Focus-visible, Disabled. Selected is persistent, whereas Pressed is momentary activation.
- **Data/workflow state:** condition such as Empty, Selected, Owned, Read-only, Loaded or Error.
- Light/Dark and responsive layout are theme/adaptations, not duplicate component families. Native dialogs and select/file pickers are browser/OS UI, not custom components. Absence of Hover on display-only elements is intentional.

States listed below are present in actual source or native controls; gaps are identified separately. Proposed changes need review; no accessibility or physical-device certification is claimed by this source audit.

## Inventory — 30 component/pattern families

### Navigation and actions (5)

**Approved and implemented on the development branch:** [Buttons, Icon Buttons & Links](button-spec.md) · [visual review](button-review.html). [Selection & Collection Controls](selection-spec.md) are also approved and implemented. The table records the original production baseline for comparison.

| ID | Component / source | Current variants and data states | Existing interactions | Audit gap / recommendation |
| --- | --- | --- | --- | --- |
| A1 | **Brand link / header** — `.brand`, `.brand-pill`, `.app-header` | Logo + name + subtitle; compact header and ≤350px reflow | Activate → Catalogue + scroll top; focus-visible | No distinct hover; legacy monogram not rendered. |
| A2 | **Tabs** — `.nav-tabs`, `.nav-tab` | Catalogue / Wanted & Spares / Compare trades; selected/unselected | Hover, selected, focus-visible; Left/Right/Home/End; roving tabindex | No dedicated pressed or disabled; selected tab badge CSS is unused in navigation. |
| A3 | **Action button** — `.btn`, `.btn-white`, `.btn-dark`, `.btn-outline`, `.btn-dark-subtle` | Primary filled; secondary outlined/control surface; text-only or leading icon; 38px standard | Hover, pressed (translateY(1px)), focus-visible | No general disabled, busy/loading or destructive style in use; consolidate primary and secondary aliases after review. |
| A4 | **Icon button / theme toggle** — `.theme-toggle` | Moon in Light / sun in Dark; 38×38px; aria-pressed tracks Dark | Inherited secondary hover, pressed, focus-visible, toggle | Distinguish toggle state from pointer press; verify touch target. |
| A5 | **Link / text action** — `.creator-links a`, `.app-footer a`, `.privacy-settings-link` | External icon link, inline underlined link, settings text button | Creator/settings hover, keyboard focus-visible, expanded settings | No explicit visited treatment; distinguish link from button semantics. |

### Form and filtering controls (8)

**Approved and implemented on the development branch:** [Input, Select & Textarea](form-spec.md) · [visual review](form-review.html). [Selection & Collection Controls](selection-spec.md) are also approved and implemented; the source inventory records the original baseline for comparison.

| ID | Component / source | Current variants and data states | Existing interactions | Audit gap / recommendation |
| --- | --- | --- | --- | --- |
| B1 | **Search input** — `.search-field`, `.search-input` | Empty/placeholder, filled, browser search-clear where available; compact placeholder | Live input filtering, focus border and focus-visible | No dedicated hover/error/disabled; no validation required for search. |
| B2 | **Native select** — `.select-wrap`, `.filter-select` | All artists / chosen artist; live option counts | Native open/options/keyboard, focus border, focus-visible | Native menu is browser/OS UI; no custom dropdown. No disabled/error used. |
| B3 | **Text input + helper** — `.collector-field input`, `.collector-help` | Optional nickname, empty/filled, max 40, helper; mobile 16px | Focus border, focus-visible, input/blur cleanup, local persistence | Spellcheck/autocorrect/autocapitalize off from hotfix. No hover/error/disabled; length/sanitization existing behavior. |
| B4 | **Textarea** — `.trade-textarea` | Editable empty/filled import; read-only selectable generated message | Focus border, focus-visible, selection, vertical resize; edit clears loaded peer | Read-only and editable share visual style; import errors use toast, not inline invalid. |
| B5 | **Filter chip group** — `.filter-chips`, `.chip`, `.dot` | All / Owned / Missing / Spares; optional dot; selected/unselected | Hover, selected, selected-hover, focus-visible; aria-pressed | All selected states share action background; no dedicated pressed/disabled. Single select, not removable tag. |
| B6 | **Checkbox** — `.card-index input` | Native checked/unchecked 17px box + index label | Native press/check, focus-visible; uncheck multiple copies asks confirmation | No indeterminate or disabled in use; verify whole label/tap target and contrast. |
| B7 | **Quantity stepper** — `.stepper`, `.stepper-btn`, `.stepper-val` | Minus/count/plus; 0, 1, 2+, MAX 999999; 28px buttons desktop, 34px mobile | Hover when enabled, focus-visible, activate, disabled minus at 0 and plus at MAX | No dedicated pressed style; verify multi-digit quantities and touch target. |
| B8 | **Native file selection** — `#backup-file`, `#trade-file (hidden)` | Restore collection / Import trade JSON; valid, invalid or cancelled selection | Action button opens OS picker; JSON ≤1 MB; invalid file toast; input resets | No custom dropzone, file card or loading UX; browser/OS surface. |

### Collection and status (7)

**Approved and implemented:** [Badges & Progress Indicators](badge-progress-spec.md) (v0.9.0). The table records the original production baseline for comparison; approved runtime sizes are 24px status/count badges, 8px dot, 48/40/28px ring.

| ID | Component / source | Current variants and data states | Existing interactions | Audit gap / recommendation |
| --- | --- | --- | --- | --- |
| C1 | **Summary stat card** — `.stat-card`, `.stat-value` | Collected ratio, Missing red, Spare copies neutral, Completion (+ring/physical total); 0 / intermediate / full | Read-only live update | Not clickable. is-spare class applied but final text color primary. Test large total / 24px compact statistic. |
| C2 | **Progress ring** — `.progress-ring` | 0%, partial, 100%; 52/38/28px responsive, track + fill | 450ms value animation; reduced-motion override | Decorative; text percentage conveys value. No interactive states. |
| C3 | **Recipe card** — `.recipe-card` | Missing (0), Owned (1), Spare (2+ and owned border), long title/artist, large quantity | Missing border hover; owned/spare retain border; children receive focus/activation | Card itself not clickable. Same surface shadow in all states. Test wrap. |
| C4 | **Status badge** — `.status-pill` | Missing red, Owned green, +N spare(s) amber; 22px high, 11px semibold | Noninteractive | Always label; distinguish spare from total quantity; no hover/disabled. |
| C5 | **Count badge and status dot** — `.tab-badge`, `.dot` | Neutral panel count (0 / N); 7px colored status dots; selected filter dot follows action ink | Noninteractive | Keep Count Badge distinct from Status Badge; selected navigation count rule unused. |
| C6 | **Result count** — `.catalogue-result` | All cards count; filtered count + shown; zero | Polite live update | Display only; no loading since local filtering. |
| C7 | **Empty state** — `.empty-state`, `.match-empty` | No matching recipe cards / no missing / no spare copies / no match yet vs loaded no matches | Static text updates with data | Preserve meaningful text; no illustration/CTA needed unless recovery action exists. |

### Panel and trade patterns (5)

**Approved and implemented:** [Composite Components v0.10.0](composite-spec.md). Shared 24/20/16px panel padding, 20/12px grid gap, 16px match headings and content-sized compact rows; this table records original baseline behavior. Runtime QA is documented in the specification.

| ID | Component / source | Current variants and data states | Existing interactions | Audit gap / recommendation |
| --- | --- | --- | --- | --- |
| D1 | **Surface panel + header/list** — `.surface-panel`, `.panel-head`, `.compact-list` | Spares panel (count, Copy list), Missing panel (count); populated/empty/scrollable, max list height 520px | Scroll, copy action, focus recovery after row removal | Not interactive card; audit keyboard scrolling and last-row removal. |
| D2 | **Compact list row** — `.compact-row` | Spare title + artist/spares + stepper; missing title + artist + secondary Add | Embedded actions, rerender moves/restores focus | Row not clickable. Test long text, 320px and last spare. |
| D3 | **Trade box** — `.trade-box`, `.trade-actions` | Share trade list vs Compare with another collector; editable vs read-only; Clear after peer loaded | Copy/export/compare/import/clear | Composition of existing controls. Errors via toast; no loading spinner. |
| D4 | **Trader identity** — `.peer-identity`, `.collector-help` | No trader loaded / unnamed / named; timestamp / message source / unavailable date | Polite live update on import/clear/input edit | Unnamed and uninitialized use muted is-empty but different labels; noninteractive. |
| D5 | **Trade match panel + chip** — `.match-card`, `.match-list`, `.match-chip` | Receive / give; no trader yet / imported no matches / populated; count and name+quantity | Live recalc on collection edits; Clear removes peer | Match chip display only, not filter chip. Test long names and many matches. |

### Feedback, consent, attribution (5)

**Approved and implemented:** [Feedback & System Components v0.11.0](feedback-spec.md), including companion Privacy notice. Table records original baseline for comparison. Shared feedback stack and visible storage notices implemented; native confirmation and consent decision logic preserved.

| ID | Component / source | Current variants and data states | Existing interactions | Audit gap / recommendation |
| --- | --- | --- | --- | --- |
| E1 | **Toast** — `.toast`, `.toast.error` | Hidden; information/success share neutral surface (3500ms); red error persists until next message/tab change | Polite status announcement; pointer-events none | No dismiss control; audit persistent error discoverability, long text and announcements. |
| E2 | **Storage status / recovery** — `#save-state`, `.storage-recovery` | Stored/Saved; unavailable/unsaved; conflict; unreadable + Download original / Start fresh | Action buttons; native confirm; preserve unreadable original during restore | Warning placement at footer may be hard to find; do not change recovery logic during styling. |
| E3 | **Native confirmation** — `window.confirm` | Restore overwrite, remove all copies when quantity >1, start fresh/reset | Confirm/cancel; native browser/OS surface | No custom modal. Document behavior and preserve safeguards. |
| E4 | **Analytics consent panel** — `.analytics-panel`, `.analytics-status` | No preference; allow/decline; settings reopened; storage failure; cross-tab change; reload/withdrawal guidance | Equal controls, settings expanded, focus heading, restore opener, Esc only after choice | Non-modal fixed overlay; test overlay/toast coexistence, long status, keyboard. No analytics before opt-in. |
| E5 | **Attribution surfaces & footer** — `.creator-section`, `.redgrass-section`, `.app-footer` | Creator / partner; responsive logos and stacked layout; disclaimer, privacy, save status, copyright | Logo and external links, privacy settings text action | Shared surface, no clickable card; retain attribution and disclosures. |

## State coverage at a glance

| Control | Default | Hover | Pressed | Focus-visible | Disabled | Persistent/state variation |
| --- | --- | --- | --- | --- | --- | --- |
| Primary & secondary button | Yes | Yes | Yes | Yes | Gap (not used) | No busy state in runtime |
| Theme icon button | Yes | Inherited | Yes | Yes | Not used | Dark/Light pressed |
| Navigation tab | Yes | Yes | No dedicated | Yes | Not used | Selected |
| Status filter | Yes | Yes | No dedicated | Yes | Not used | Selected, selected-hover |
| Search & nickname | Yes | No dedicated | N/A | Yes + focus border | Not used | Empty/filled |
| Native select | Yes | No dedicated | Native | Yes + focus border | Not used | Selection and native options |
| Textarea | Yes | No dedicated | N/A | Yes + focus border | Not used | Empty/filled/read-only |
| Checkbox | Native | Native | Native | Yes | Not used | Checked/unchecked |
| Stepper controls | Yes | Yes | No dedicated | Yes | Yes | At min, in range, max |
| Text links/action | Yes | Creator/settings only | Native | Yes | Not used | Settings expanded |
| Display-only panels/badges | Yes | N/A (recipe border excepted) | N/A | On controls only | N/A | Data variants above |

[Badges & Progress Indicators (v0.9.0 approved)](badge-progress-spec.md) · [Before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/2601ec692338aca8235407f31014f3f63ad3cab3/painters-arsenal/design-system/badge-progress-review.html): 24px badges, 8px dots, 48/40/28px progress ring; implemented; actual app QA documented in specification.

No generic loading/skeleton state, dropdown component, accordion, switch, radio, slider or custom modal is implemented in the tracker. Do not add variants just to fill a matrix. Empty results, native confirmation, read-only content and selected tabs are not Disabled.

## Sibling screen, compatibility and consistency

The [Privacy notice](../privacy.html) is a companion page, not a tracker panel. It uses its own inline stylesheet and reads the saved Light/Dark theme. It has a header/back link, article surface, headings, paragraphs, lists, external links and footer. The historical baseline used hard-coded separate theme colors, 15px body, 20px H2, 28–36px H1, separate spacing and focus offset. v0.11.0 now imports canonical tokens and uses 16px body, 18px H2 and 28px H1; all original Privacy notice copy and links remain unchanged.

Legacy/unrendered styles include the brand monogram, selected-navigation count badge selector, btn-dark (primary alias; used in guide), tab-panel.is-active (live visibility via hidden), and toast.is-visible (live visibility via hidden). Audit cascade and live references before removing any alias. The baseline guide used semantic status pills for counts while runtime used neutral tab-badge. v0.9.0 migrated both guide and runtime to neutral .count-badge and removed the unused selected-navigation badge override. Guide nickname sample lacks current spellcheck attributes; the new audit uses actual input attributes.

## Review sequence and remaining scope

1. **Buttons and text actions:** approve semantic Primary/Secondary/Icon/Text naming; unify duplicate style aliases without visual changes; decide if Disabled is needed for future work. Document appropriate action choice, height and icon placement; no generic loading unless real asynchronous operation needs it.
2. **Form controls:** unify focus-border/ring approach; document editable/read-only/filled/placeholder; review error/disabled patterns only for meaningful actual use. Review 16px mobile text and native selector/file behavior.
3. **Selection and collection controls:** [v0.8.0 approved specification](selection-spec.md) · [before/after interactive review](https://raw.githack.com/Ulverbite/painters-arsenal/a1f432d070a5510476d4876738ec444e8c350e66/painters-arsenal/design-system/selection-review.html). Implemented: 40/44px tabs and filters, 20px native checkbox with 44px touch label and rounded 4px focus ring, 32/44px stepper; distinct Selected vs Pressed. See specification for implementation QA.
4. **Badges & progress:** [v0.9.0 approved and implemented](badge-progress-spec.md).
5. **Composite collection/trade components:** [v0.10.0 approved specification](composite-spec.md) · [verified before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/5f9e9d32b2168aa192d720778935cf24426ab890/painters-arsenal/design-system/composite-review.html). Covers card, stat, panel, compact row, trade box, match result and empty states. Implemented; 60 initial app geometry cases and 36 repeated cases after the compact-row correction. Actual functional QA documented in specification.
6. **Feedback and privacy:** [v0.11.0 approved specification](feedback-spec.md) · [interactive before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/e97630cf5fff6563dbaf96295d4bb83cb25a343c/painters-arsenal/design-system/feedback-review.html). Toast and consent stack, recovery notice visibility, native confirmation, attribution, privacy page foundation tokens. 24 historical visual specimens and 6 short-height stress specimens checked. Approved, implemented and 13 actual-runtime fixture test groups passed twice; direct Backup/Restore and Privacy deep-link focus verified. Physical-device release QA remains.

For each family record anatomy, variants, state behavior, dimensions, token mapping, keyboard contract, responsive examples and usage. Approve proposals before changing any runtime CSS or JavaScript. Review both themes and desktop/mobile (including 320px and physical touch devices). Preserve collection and trade logic, local persistence, analytics consent and native confirmations.
