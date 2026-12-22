# Painters Arsenal — Design System

**Version:** 1.0.0 · **Visual direction:** Wet Palette Studio · **Status:** first approved stable baseline. Shared colour, typography, spacing, radius and elevation tokens; responsive layouts and all 30 reviewed component families implemented. Final regression passed; project owner confirmed mobile QA. Deployment is tracked in [PR #3](https://github.com/Ulverbite/painters-arsenal/pull/3).

The design system is the living UI reference for the [Painters Arsenal Collection Tracker](https://tools.ulverbiteminiatures.com/painters-arsenal/). It documents the existing product and deliberate design-system refinements; it is not a wholesale redesign. It belongs to the independent tracker by Ulverbite Miniatures; it is not an official Redgrass Creative design system.

**Checkbox maintenance:** [PR #5](https://github.com/Ulverbite/painters-arsenal/pull/5) deployed the input-style unchecked surface and inset with the stronger checkbox border. The current unreleased follow-up standardizes checked and indeterminate paint, 4px corners and a theme-aware checkmark using existing tokens; the actual native control, keyboard focus, touch targets and collection behavior remain unchanged. See [selection spec](selection-spec.md).

**Startup recovery (deployed in PR #5):** before the first successful catalogue render, display a shared surface panel with a loading status, withholding collection statistics and controls. On a module-load failure or a 12-second initialization timeout, retry automatically once per tab/path when online and session storage is available; if unsuccessful, show a persistent retry action. The guard does not change collection data or preferences. The normal application layout is unchanged after readiness.

## Start here

- [Visual style guide](style-guide.html) — theme-switchable examples using the same CSS as the application. Open via a local web server (not GitHub's file viewer).
- [Component & interaction-state audit](component-audit.md) — documented inventory of 30 existing UI families, variants, interaction states, data states and follow-up opportunities.
- [Interactive component review](component-audit.html) — isolated, theme-switchable examples using the current application styles; open via a local web server.
- [Buttons, Icon Buttons & Links — component specification](button-spec.md) — approved 32 / 40 / 44px sizes, variants, states and migration plan; [interactive before/after review](button-review.html).
- [Input, Select & Textarea — component specification](form-spec.md) — approved shared field size, variants, typography and state contract; [archived before/after review](form-review.html). Implemented on the development branch.
- [Selection & Collection Controls — approved](selection-spec.md) — Tabs, Filter Chips, Checkbox and Stepper, [interactive before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/a1f432d070a5510476d4876738ec444e8c350e66/painters-arsenal/design-system/selection-review.html); implemented on the development branch, rounded checkbox focus ring included.
- [Badges & Progress Indicators — approved](badge-progress-spec.md) — status/count badges, status dots and responsive completion ring; [interactive before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/2601ec692338aca8235407f31014f3f63ad3cab3/painters-arsenal/design-system/badge-progress-review.html); implemented on the development branch.
- [Composite Components — v0.10.0 approved](composite-spec.md) — Stat Card, Recipe Card, Surface Panel, Compact Row, Trade Box, Trade Match and Empty State; [interactive before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/5f9e9d32b2168aa192d720778935cf24426ab890/painters-arsenal/design-system/composite-review.html). Implemented on the development branch; actual-app QA documented in specification.
- [Feedback & System Components — v0.11.0 approved](feedback-spec.md) — Toast, storage status and recovery, native confirmation, consent, attribution and Privacy notice; [interactive before/after review](https://raw.githack.com/Ulverbite/painters-arsenal/e97630cf5fff6563dbaf96295d4bb83cb25a343c/painters-arsenal/design-system/feedback-review.html). Implemented in the development branch; [isolated functional regression QA](https://raw.githack.com/Ulverbite/painters-arsenal/7efaa85541724cb3b56e5c03e569a29f146f2ab7/painters-arsenal/design-system/feedback-qa.html).
- [Final release regression QA](release-qa.md) — **24/24 groups passed in Chromium, 108 responsive geometries**; [run the isolated full suite](https://raw.githack.com/Ulverbite/painters-arsenal/621843b73928491236baee98b06cdd440a4ebbe1/painters-arsenal/design-system/release-qa.html). Project-owner mobile QA confirmed; other unverified platforms and limitations are in the report.
- [Actual app viewport QA](button-qa.html) — isolated responsive harness using development app source; [pinned verified preview](https://raw.githack.com/Ulverbite/painters-arsenal/de94aeacaa9dcc6dbb48cf464ff19dc6a8a659bd/painters-arsenal/design-system/button-qa.html).
- [tokens.css](tokens.css) — canonical, runtime CSS variables for light and dark themes, typography, shape, effects and responsive layout.
- [styles.css](../styles.css) — application component styles, shared by the visual guide.
- [Application](../index.html) — behaviour, HTML and rendered component markup; the source for exact interaction contracts.
- [Foundation QA v0.5.0](foundation-qa.md) — final foundation review, scope and results; [interactive app snapshot](https://htmlpreview.github.io/?https://github.com/Ulverbite/painters-arsenal/blob/238b1db47118e9ab7f8eb095b8cfcb132c4105bc/painters-arsenal/visual-qa.html) and [self-contained visual guide](https://htmlpreview.github.io/?https://github.com/Ulverbite/painters-arsenal/blob/0d0733dd50ad620ece9f4cbf4a6a03eaf8504eeb/painters-arsenal/style-guide-qa.html). These QA snapshots are separate from production.

The tracker defaults to dark and remembers the user's choice. Light and dark are equivalent first-class themes. Avoid introducing a third palette or one-off hard-coded colours. The legacy `--bg-dark*`, `--ink-on-dark*` and `--line-dark` variables are retained for CSS compatibility; prefer surface and ink roles for new work.

## Principles

1. **Collection first.** Make ownership, missing cards, duplicate quantities and completion easy to scan.
2. **Trade with confidence.** Distinguish sharing, importing, receiving and giving; never confuse a spare count with a total count.
3. **Compact but approachable.** Prioritise legible names, purposeful actions, responsive layouts and keyboard access over decorative clutter.
4. **Local-first and transparent.** Preserve the visible backup/restore flow, optional analytics choices, creator attribution and clarity about local browser storage.

## Foundations

### Colour and semantic tokens

Use semantic roles, not raw hex values, in component rules. Only the canonical file defines production values. The table is a human-readable snapshot; edit both when changing colours.

| Token | Light | Dark |
| --- | --- | --- |
| `--bg-page` | `#f1f5f8` | `#0e1116` |
| `--bg-surface` | `#ffffff` | `#181e26` |
| `--header-bg` | `#ffffff` | `#131820` |
| `--input-bg` | `#f8fafc` | `#12171e` |
| `--ink-primary` | `#182431` | `#f1f5f9` |
| `--ink-secondary` | `#52637a` | `#8b9bb4` |
| `--ctrl-bg` | `#e9eff4` | `#1f2733` |
| `--ctrl-hover` | `#dce7ef` | `#2b3544` |
| `--line-card` | `#d1dce5` | `#2b3544` |
| `--border-strong` | `#8195a9` | `#415066` |
| `--brand-mark` | `#007a52` | `#00e599` |
| `--action-hover` | `#006342` | `#35efb0` |
| `--state-owned` | `#007a52` | `#00e599` |
| `--state-owned-bg` | `#e2f6ec` | `rgba(0,229,153,.14)` |
| `--state-missing` | `#b91f48` | `#ff5376` |
| `--state-missing-bg` | `#fff0f3` | `rgba(255,83,118,.14)` |
| `--state-spare` | `#865400` | `#fbbf24` |
| `--state-spare-bg` | `#fff4d8` | `rgba(251,191,36,.16)` |
| `--focus-ring` | `#007a52` | `#00e599` |
| `--toast-error` | `#a61b3d` | `#a61b3d` |

**Status meanings:** Owned = green (quantity ≥ 1); Missing = red/pink (quantity = 0); Spare = amber (quantity ≥ 2, spare quantity = total − 1). A card with spares is still owned. Use text labels and quantities in addition to colour. Active navigation and filters use the action colour; selected filter-dot colour follows the action text, not the underlying status.

### Text colours by theme

Text colours are semantic foreground roles. Use the role appropriate to the content and its surrounding surface, rather than choosing a hue by appearance. Regular text must not use the disabled foreground; status colours are always paired with a label or quantity.

| Foreground role | CSS token | Light theme | Dark theme | Current use |
| --- | --- | --- | --- | --- |
| Primary text | `--ink-primary` | `#182431` | `#f1f5f9` | Page titles, card names, primary body text and values |
| Secondary text | `--ink-secondary` | `#52637a` | `#8b9bb4` | Labels, supporting text, inactive navigation and footer |
| Muted text | `--ink-muted` | `#52637a` | `#8b9bb4` | Artists, card index and stat denominator |
| Placeholder | `--ink-placeholder` | `#52637a` | `#8b9bb4` | Empty form fields and unloaded trader name |
| On action | `--action-ink` | `#ffffff` | `#0e1116` | Primary buttons, active tabs and selected filter chips |
| Owned / positive | `--state-owned` | `#007a52` | `#00e599` | Owned badge and trade-match labels |
| Missing | `--state-missing` | `#b91f48` | `#ff5376` | Missing badge and missing count |
| Spare | `--state-spare` | `#865400` | `#fbbf24` | Spare quantity badge |
| Brand / link hover | `--brand-mark` | `#007a52` | `#00e599` | Creator links on hover; emblem and theme icon |
| Toast text | `--toast-ink` | `#ffffff` | `#f1f5f9` | Informational and success toasts |
| Error toast text | `--toast-error-ink` | `#ffffff` | `#ffffff` | Explicit white foreground in .toast.error (both modes) |
| Disabled foreground | `--disabled-ink` | `#9aa8b8` | `#526177` | Disabled stepper icon, not ordinary readable text |
| Inverse foreground | `--inverse-ink` | `#ffffff` | `#0e1116` | Legacy brand monogram; retained compatibility |
| Progress text alias | `--progress-text` | `#182431` | `#f1f5f9` | Alias of primary text; completion currently uses --ink-primary |
| Selected tab badge | `--action-bg` | `#007a52` | `#00e599` | Legacy selected-navigation badge foreground; not present in current nav markup |

The first four roles are intentionally separate even though secondary, muted and placeholder currently resolve to the same value in each theme. This permits future accessibility or hierarchy adjustments without renaming component styles. Error toast text is now explicitly named `--toast-error-ink`, reusing the existing white foreground value. Feedback warning/error aliases resolve to existing spare/missing state foreground and background colours. The inverse foreground and selected tab badge are compatibility roles; the progress alias resolves to primary text. See the [interactive specimens](style-guide.html#text-colours-title) for both actual theme colours side by side.

### Typography

The type system uses two variable font families, with **four heading styles** and **six paragraph styles**. Style names describe visual hierarchy rather than a particular component. Use the same style for multiple purposes, and choose a text colour independently from the semantic foreground tokens. The scale is identical in both themes.

- **Space Grotesk** (`--font-display`) — headings, display text and prominent values.
- **Plus Jakarta Sans** (`--font-sans`) — paragraphs, controls, labels, supporting text and compact UI text.

#### Heading — Space Grotesk

| Style | CSS utility | Size | Default weight | Line height | Tracking | Example uses |
| --- | --- | ---: | ---: | --- | --- | --- |
| Heading 1 | `.type-heading-1` | 28px | 700 | 1.15 | −0.02em | Statistics and trade match counts; 24px for stat values at ≤540px |
| Heading 2 | `.type-heading-2` | 18px | 600 | 1.35 | −0.015em | Brand (700), creator/partner, trade and analytics headings |
| Heading 3 | `.type-heading-3` | 16px | 600 | 1.35 | −0.015em | Panel and trade-match headings; stat denominator (400); mobile brand |
| Heading 4 | `.type-heading-4` | 14px | 600 | 1.35 | −0.01em | Recipe titles; compact brand at ≤360px |

#### Paragraph — Plus Jakarta Sans

| Style | CSS utility | Size | Default weight | Line height | Example uses |
| --- | --- | ---: | ---: | --- | --- |
| Paragraph 1 | `.type-paragraph-1` | 16px | 400 | 1.5 | Trader identity (400/600); responsive form controls |
| Paragraph 2 | `.type-paragraph-2` | 14px | 400 | 1.5 | Empty states, desktop field values |
| Paragraph 3 | `.type-paragraph-3` | 13px | 400 | 1.5 | Body, trade text, standard buttons, navigation, filters, labels, quantity and row titles (400/500/600) |
| Paragraph 4 | `.type-paragraph-4` | 12px | 400 | 1.5 | Artist details, results, index, helper and footer text; mobile header button (500); status/count badges (600) |
| Paragraph 5 | `.type-paragraph-5` | 11px | 400 | 1.5 | Physical total, compact tabs (500), creator wordmark (700) |
| Paragraph 6 | `.type-paragraph-6` | 10px | 400 | 1.5 | Brand subtitle (700); reserve for compact supplementary text |

#### Weight variants — both families

| Weight | Value | CSS utility |
| --- | ---: | --- |
| Regular | 400 | `.type-weight-regular` |
| Medium | 500 | `.type-weight-medium` |
| Semibold | 600 | `.type-weight-semibold` |
| Bold | 700 | `.type-weight-bold` |

For example, use `class="type-paragraph-3 type-weight-medium"` for a 13px medium-weight label, or `class="type-heading-3"` for a reusable 16px semibold heading. Choose HTML elements in accordance with semantic document structure; visual heading style numbers do not dictate HTML heading levels.

The utilities and production components share the numeric size tokens in [tokens.css](tokens.css) (`--type-heading-1-size` through `--type-heading-4-size`, and `--type-paragraph-1-size` through `--type-paragraph-6-size`) plus weight tokens. All production component font-size declarations now reference this scale, including mobile overrides.

#### Responsive variants and component exceptions

Use the general styles for new content. Existing components retain their established line heights, letter spacing, case and contextual weights where they have a functional reason; their font sizes are bound to the shared scale.

- Heading 1: 28px. The statistic value (including Compare match counts) uses a 24px responsive exception at ≤540px; the generic Heading 1 utility stays 28px.
- Heading 2: 18px. Creator, partner, trade and analytics titles share this size.
- Existing brand name: Heading 2 / Bold (18px) → Heading 3 (16px) at ≤540px → Heading 4 (14px) at ≤360px. The subtitle is Paragraph 6 / Bold (10px) with uppercase and 0.08em tracking.
- Search, select, nickname and textarea controls: 14px Regular on desktop and a 16px Paragraph 1 override on ≤820px or coarse pointers to prevent automatic mobile zoom. Single-line fields use 44px on mobile/coarse pointers.
- Compact navigation: Paragraph 3 / Medium (13px) → Paragraph 5 / Medium (11px) at ≤540px (also at ≤360px).
- Header actions: Paragraph 3 / Medium (13px) → Paragraph 4 / Medium (12px) at ≤540px.
- Status and count badges use Paragraph 4 / Semibold (12px), Plus Jakarta Sans, 24px min height and 4px radius. Count badges use neutral colors and 24px min width; status badges retain status colours. Status dots are 8px; progress ring is 48/40/28px by viewport. Statistics, count badges, card indexes and steppers retain tabular figures.
- Use Paragraph 6 only for brief supplementary text such as the brand subtitle. Prefer at least Paragraph 4 for longer supporting text and Paragraph 3 for actions.
- The legacy unused brand monogram uses 11px; it is not shown in the live header. Unstyled body text preserves the browser base size and system font fallback. Fonts remain self-hosted in [fonts](../fonts).

#### Integer size normalization

| Previous | New | Applied to |
| ---: | ---: | --- |
| 14.5px | 14px | Recipe title |
| 13.5px | 13px | Buttons, tabs, toolbar fields, steppers, row titles, match label, toast |
| 12.5px | 12px | Recipe artist |
| 11.5px | 11px | Historical count/status badges (now 12px), physical total, compact tabs |
| 10.5px | 11px | Narrowest navigation breakpoint; rounded up for legibility |
| 9px | 10px | Brand subtitle; increased for legibility |

The v0.2.1 adjustment additionally consolidates former 19px and 17px headings into 18px and the 15px compact brand into 14px. The 24px mobile-statistic exception is retained. Existing component-specific line heights and tracking are retained. The generic utilities introduce default line heights and tracking for **new** uses; existing component metrics are not silently replaced.

### Spacing

Use the shared numeric spacing primitives for padding, margins, gaps and layout insets. Both themes use the same scale. The standard rhythm is 4px; 2px and 6px are compact exceptions.

| Token | Value | Typical application |
| --- | ---: | --- |
| `--space-2` | 2px | Compact micro gaps; stepper inset |
| `--space-4` | 4px | Label-to-value spacing, compact segments |
| `--space-6` | 6px | Compact icon/text gaps and control spacing |
| `--space-8` | 8px | Inline groups, compact controls |
| `--space-12` | 12px | Mobile gutters, grid gaps and control padding |
| `--space-16` | 16px | Card/panel padding and standard grid rhythm |
| `--space-20` | 20px | Desktop card padding, panel spacing |
| `--space-24` | 24px | Section spacing and intermediate gutters |
| `--space-32` | 32px | Desktop workspace gutter and large spacing |
| `--space-40` | 40px | Larger mobile page bottom padding |
| `--space-48` | 48px | Page bottom padding and footer separation |
| `--space-64` | 64px | Desktop page bottom padding |

These categories are examples, not mandatory semantic roles. Use the existing responsive aliases `--workspace-gutter`, `--grid-gap`, `--card-padding`, `--section-gap` and `--control-padding` when layout should respond to viewport width. They resolve to the primitives; prefer an alias over a fixed step when the purpose matches. Workspace panels share `--panel-padding` (24/20/16px), `--panel-gap` (20/12px), `--panel-header-gap` (12px), `--panel-content-gap` (16px) and compact-row padding aliases (8px block / 12px inline). Wrapped rows grow with their content instead of shrinking. Feedback uses `--feedback-inset` (24px desktop / 12px mobile, additionally respecting safe area) and `--feedback-gap` (12px). Use literal zero and auto where appropriate. Input icon allowances may combine primitives using `calc()`; the `-1px` screen-reader-only margin is not visual spacing. Do not change control heights, icon sizes, outlines or type metrics merely to fit the spacing scale.

See [the full source spacing audit](spacing-audit.md) for all 27 original positive values, the mapping and affected selectors. The [visual guide](style-guide.html#spacing-title) includes true-size specimens.

### Border radius

Use only these three corner radius primitives. They are shared by light and dark themes. The numeric names describe the shape and do not limit use to a particular component.

| Token | Value | Component examples |
| --- | ---: | --- |
| `--radius-4` | 4px | Status/count badges, quantity stepper buttons, checkbox indicator and focus ring |
| `--radius-6` | 6px | Buttons, inputs, select, navigation tabs, filter chips, stepper, compact rows, trade textarea and match chips, toast |
| `--radius-8` | 8px | Stat and recipe cards, segmented navigation container, panels, trade workspace, match cards, creator surface/logo and analytics panel |

**Geometric exception:** `--radius-circle: 50%` is for round status dots and the legacy unused monogram. It is not a fourth corner-radius step. The SVG progress ring is already circular by geometry. The app now defines its component radius groups together in the shared CSS to avoid overridden radius declarations. Guide-only components use the same primitives; see [true-size radius specimens](style-guide.html#radius-title) and [Border radius audit](radius-audit.md) for all historical values and selector mappings.

### Elevation and shadows

The approved system uses two external elevation levels and one inset treatment. The geometry is identical across themes; the colour and opacity respond to the background.

| Token | Geometry | Light | Dark | Use |
| --- | --- | --- | --- | --- |
| `--shadow-surface` | `0 2px 8px` | `rgba(24,36,49,.05)` | `rgba(0,0,0,.28)` | All cards, panels and creator surfaces |
| `--shadow-overlay` | `0 8px 24px` | `rgba(24,36,49,.18)` | `rgba(0,0,0,.44)` | Toast and optional analytics panel; future floating surfaces when appropriate |
| `--shadow-inset` | `inset 0 1px 2px` | `rgba(24,36,49,.04)` | `rgba(0,0,0,.45)` | Input controls and textarea |

- Owned / spare cards retain their green `--owned-border`, checkmark and readable state labels; regular and owned cards use the same surface shadow, including hover.
- Active navigation retains the action background, text and focus-visible outline. It has **no shadow**. A selection state is not an elevation level.
- Use only these three shadow tokens for new shadow treatments. No coloured glows; `none` is the absence of a shadow, not another scale step.

See [Shadow & elevation audit](shadow-audit.md) for the previous six effects, approved changes and comparison; the [visual guide](style-guide.html#shadow-title) includes live examples.

### Layout dimensions

| Foundation | Existing value / token |
| --- | --- |
| Workspace max width | 1240px, includes gutters |
| Shared grid rhythm | `--grid-gap`, `--card-padding`, `--section-gap`; see spacing and responsive table |
| Button / filter control heights | 32 / 40 / 44px button size scale (40px default); 32 / 40 / 44px field size scale (40px default, 44px mobile/coarse-pointer); textarea ≥128px; nickname 44px; Tabs / Filter Chips 40px desktop / 44px mobile |

Do not treat every historical fixed CSS value as a reusable design token. Standardise new values where appropriate, and document exceptions rather than silently changing existing screens.

### Responsive layout

| Viewport width | Overview columns | Catalogue columns | Gutter | Grid gap | Card padding | Section gap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| >1100px | 4 | 4 | 32px | 16px | 20px | 24px |
| 821–1100px | 2 | 2 | 24px | 16px | 16px | 24px |
| 541–820px | 2 | 2 | 20px | 12px | 16px | 20px |
| 361–540px | 2 | 1 | 12px | 12px | 16px | 20px |
| ≤360px | 2 | 1 | 12px | 12px | 12px | 20px |

Overview, catalogue and toolbar share the workspace grid. At ≤1100px the search and set selector remain paired above filter chips. At ≤820px the header places navigation on a new row and split/match panels stack. At ≤540px the catalogue becomes a single column; the two-column overview remains. Additional compact header adjustments occur at 420px, 360px and 350px. At ≤350px the brand takes its own row, Backup/Restore and theme controls occupy a separate row, navigation distributes and wraps labels if necessary, Completion uses a three-row internal grid with a 28px progress ring, the search and artist controls stack at full width and status filters form a balanced 2×2 grid. The v0.3.0 spacing normalization retains this arrangement, with no change to font sizes, weights, colours or control dimensions. Allow additional vertical space rather than shrinking text. Avoid horizontal overflow at long text and narrow screens.

### Icons and motion

- Functional icons: generally 16 × 16px, 1.5px stroke; plus/minus use 2px stroke. Retain accessible text or an accessible label for icon-only buttons.
- Brand emblem: 32px desktop, 28px mobile; existing approved artwork, never recolour or replace outside the product's brand treatment.
- Control transitions typically 140–180ms; progress ring 450ms. Honour `prefers-reduced-motion`.

## Component inventory

The summary below is the approved foundation baseline. See the [detailed component audit](component-audit.md) and its [interactive preview](component-audit.html) for the next-phase inventory under review. The audit does not change application behaviour or approve new component styles.

| Family | CSS / markup | States or variants | Usage |
| --- | --- | --- | --- |
| Navigation | `.nav-tabs`, `.nav-tab` | Default, hover, selected, selected-hover, pressed, focus-visible | Catalogue, Wanted & Spares, Compare trades; ARIA tabs and panels; 40/44px |
| Button | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-icon`, `.btn-sm`, `.btn-md`, `.btn-lg` | Primary, secondary, icon; default, hover, pressed, focus-visible, disabled | 32/40/44px; Medium default; see [button spec](button-spec.md) |
| Links & text action | `.link-inline`, `.link-external`, `.text-button` | Inline and external anchor; inline text button | Shared hover foreground and focus ring; native semantics |
| Statistics | `.stat-card`, `.stat-value`, `.progress-ring` | Collected, missing, spares, completion | Summary values update from live collection, no fixed catalogue size |
| Fields | `.field`, `.field-sm`, `.field-md`, `.field-lg`, `.field-area`, `.field-wrap` | Empty, filled, default, hover, focus, focus-visible, read-only, disabled, invalid | Native Search, Select, Text Input and Textarea; [field spec](form-spec.md) |
| Filters | `.chip` | Default/selected, hover, selected-hover, pressed, focus-visible | All/Owned/Missing/Spares; 40/44px, 12px inline padding |
| Checkbox | `.card-index input` + adjacent label text | Input-style unchecked, standardized checked, hover, focus-visible, disabled/indeterminate reserved | 20px native control; 4px radius in both states; unchecked: `--input-bg`, `--checkbox-border`, `--shadow-inset`; checked: `--state-owned` fill/edge and 2px `--action-ink` checkmark; 32/44px label, rounded focus ring; native forced-colors fallback |
| Recipe card | `.recipe-card`, `.recipe-card.is-owned` | Missing, owned, spare; hover | Title, artist, catalogue index, status badge, checkbox and stepper |
| Status badge | `.status-pill` | `.missing`, `.owned`, `.spare` | 24px min height, 12px Semibold, 8px inline padding, 4px radius; distinguish card quantity from spare quantity |
| Count badge | `.count-badge` | Neutral 0 / N | 24px min height/width, 12px Semibold, 6px inline padding, 4px radius; Wanted & Spares panel headings |
| Status dot | `.dot` | Owned, Missing, Spares | 8px circle, paired with text |
| Progress ring | `.progress-ring` | Empty, partial, complete | 48/40/28px; track only at zero, no glow |
| Quantity stepper | `.stepper`, `.stepper-btn`, `.stepper-val` | Minus/plus; disabled minus at zero; hover/focus | 0–999999; 32px buttons desktop, 44px on narrow/coarse pointer |
| Panels & lists | `.surface-panel`, `.panel-head`, `.compact-row`, `.empty-state` | Wanted, spares, empty, scrollable | Compact list rows align; preserve actionable empty states |
| Trade desk | `.trade-box`, `.field-area`, `.collector-field`, `.peer-identity`, `.match-card` | No trader, imported trader, no matches, matches | Share, import/compare and two directional match results; aligned desktop title, nickname label/control, message label/textarea and action rows (`.trade-workspace--aligned`); both message labels use `.field-label`, mobile panels stack independently; counts use `.stat-value` (28px Bold / 24px ≤540px, primary foreground, no badge surface) |
| Feedback | `.feedback-stack`, `.toast`, `.toast.error`, `.storage-warning`, `.storage-recovery`, `.analytics-panel` | Info/success, persistent error, unsaved/conflict, unreadable recovery, initial or saved consent | Shared 390px max overlay width, 12px separation, persistent storage feedback before overview; equal consent actions, no colour-only status |
| Footer & privacy | `.creator-section`, `.redgrass-section`, `.analytics-panel` | Attribution, analytics allow/decline, settings | Keep independent-product disclosure and equal consent choices |

The visual guide contains representative specimens, not a second application and not an exhaustive interaction test.

## Accessibility and quality

Existing behaviours to retain: keyboard-visible 2px focus ring with 3px offset, labeled controls, ARIA tabs, restored focus when collection cards rerender, reduced-motion support, readable text in each theme, mobile form type at 16px, and readable status labels.

Review both theme modes and all three views at desktop (1440px), intermediate (1024/820px), mobile (390px), and narrow (320–360px). The ≤350px compact reflow is intentional; preserve visible Backup/Restore labels and the 24px statistics, and keep search/artist controls stacked. Check:

- Empty, owned and spare recipe cards; long titles/artists and multi-digit quantities.
- Tab selection, keyboard order, focus after changes, and filter/empty state.
- Backup/Restore and share/compare success/failure; no effect on existing browser data.
- No horizontal scroll, clipping, hidden actions, or unexpected reflow at theme/view changes.
- WCAG AA text contrast (4.5:1 normal text; 3:1 large text); non-text contrast and touch target sizes, including native checkbox, stepper and compact header.
- Analytics choices remain equally prominent and independent of tracker access.

**Known baseline follow-ups:** some historical overridden non-radius component rules remain, and some small action targets require a dedicated accessibility audit. This baseline does not claim WCAG conformance.

## Change workflow

1. Use this file and the visual guide before designing a new feature or changing UI.
2. Update the semantic token once in `tokens.css` (both modes where applicable); favour existing component classes and patterns.
3. Add a new component/state only if needed. Extend `styles.css`, its specimen and the inventory together.
4. Check the regression checklist above, then open a PR identifying changed tokens, affected screens and intentional visual differences. Keep collection/storage logic separate from design-system changes.
5. Update the version and changelog for meaningful changes. When production CSS conflicts with this documentation, reconcile the difference before relying on it; never duplicate values in app-only overrides without recording the reason.

## Changelog

The entries below record the milestones and QA status at the time of each change.

- **1.0.0 — 21 December 2026** — First stable Design System baseline consolidating the approved foundations and all 30 component families in the tracker, Style Guide and component specifications. Final Chromium regression: 24/24 test groups and 108 responsive geometries; native Backup/Restore and share/Compare checks; project-owner mobile QA confirmed. No new runtime behaviour or design-token values introduced by the version promotion. See [release notes](release-notes-v1.0.0.md) and [final QA](release-qa.md). Production deployment is tracked in PR #3.

- **0.11.0 (development)** — Approved and implemented Feedback & System Components, completing review of 30 families. Unified toast/consent layout; persistent storage warning/recovery near collection, safe-area/short-height scrolling, equal consent actions, shared attribution panel rhythm and Privacy notice tokens. 13 isolated runtime test groups passed twice (including 36 collection view, 10 simultaneous feedback and 8 Privacy geometry combinations). Actual Backup/Restore and privacy deep link verified separately. No collection algorithm or consent decision change; no live analytics sent; physical-device/release QA remains. See [feedback specification](feedback-spec.md).

- **0.10.0 (development)** — Approved and implemented Stat Card, Recipe Card, Surface Panel, Compact Row, Trade Box, Trade Match and Empty State. Unified responsive panel padding/gaps, 16px match headings and adaptive wrapping; corrected scrollable compact-row vertical overlap. 60 initial actual-app geometry checks and 36 repeated checks after correction; Backup/Restore, keyboard focus, Add, Copy and Compare checked with real app controls. Physical-device and release QA pending. See [composite specification](composite-spec.md).

- **0.9.0 (development)** — Approved and implemented status/count badges (24px, 12px Semibold, radius 4px), 8px status dots and responsive 48/40/28px completion ring. Actual app verified in 36 partial-collection combinations and 18 maximum-quantity combinations, plus empty Restore. No measured horizontal overflow. Full physical-device/release QA pending.
- **0.8.0 (development)** — Approved and implemented Tabs, Filter Chips, Checkbox and Quantity Stepper. Tabs/filters 40/44px, native checkbox 20px with 44px touch target and rounded 4px focus ring, stepper 32/44px. Shared selection sizing aliases, pressed/selected-hover treatment, consolidated obsolete component rules; retained colors, type, status semantics and runtime JS. Verified 36 actual-app simulated width/theme/view combinations plus filter, keyboard, checkbox and last-spare behavior. Final physical-device and release QA pending.

- **0.7.0 (development)** — Approved and implemented native field family: Input, Search, Select, Textarea, 32/40/44px single-line sizing, 14px desktop and 16px mobile type, 12px padding, shared hover/focus/disabled/invalid treatment; read-only text remains selectable with distinct surface, textarea minimum 128px. No application validation, filtering, storage or trade logic changes. Initial field QA passed 20 simulated viewport/theme/view combinations plus search, artist filtering, nickname-generated message and invalid Compare behavior. Pending device and final release QA/deployment.

- **0.6.0 (development)** — Approved and implemented action components: two button variants, square icon button, 32/40/44px size scale with 12/12/16px horizontal padding, native disabled treatment, shared link and text-button roles. Standard height changes 38→40px; compact header and consent exceptions retained. No collection or storage logic changes. Initial action component QA passed 24 tested width/theme/view combinations; final full-device QA and deployment pending.

- **0.5.0** — Approved the three-shadow system (`--shadow-surface`, `--shadow-overlay`, `--shadow-inset`) in both themes. Removed coloured glows while retaining state borders/labels; consolidated nine old runtime declarations into three groups; added live shadow specimens and completed foundation visual QA across 48 simulated width/theme/view combinations plus populated trade results. Preserved typography, colour tokens, spacing, radii, control dimensions and collection logic.

- **0.4.0** — Consolidated 35 component border-radius declarations into four grouped rules using the three shared primitives (4, 6, 8px) and a 50% circle geometry exception. Removed the obsolete radius aliases and overridden 10/12/22px and round stepper rules, added true-size radius specimens and a complete source audit. The 12 before/after browser combinations (320/1280px × dark/light × all three views) found no computed radius differences or horizontal overflow in tested UI. The 390px light Catalogue control also passed. Spacing, typography, colour, control dimensions, elevation and collection logic remain unchanged.

- **0.3.0** — Introduced 12 shared spacing primitives (2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64px), normalized component and guide padding/margin/gap and layout insets, mapped responsive aliases to primitives, added live spacing specimens and the complete spacing audit. Preserved typography, colour, control dimensions, shapes, shadows and collection logic. Verified 48 view/width/theme combinations in Chromium without measured overflow.

- **0.2.2** — Reflowed the header, completion statistic and catalogue filters at ≤350px without changing typography tokens or themes. Browser QA with embedded fonts: all three views at 320px in dark and light had no measured horizontal overflow in the tested UI; Catalogue at 360, 390 and 1280px in light also checked. This is simulated Chromium viewport testing, not physical-device certification.

- **0.2.1** — Consolidated Heading 2 and 3 into 18px; the standard heading scale is now 28, 18, 16 and 14px. Preserved the 24px mobile-statistics exception and mapped the narrow brand to 14px. Paragraphs and foreground colours are unchanged.
- **0.2.0** — Replaced component-specific typography entries with five heading and six paragraph styles, added shared size/weight tokens and reusable type utilities, eliminated fractional production font sizes, and increased the smallest subtitle/navigation text for readability. Both theme palettes and collection logic remain unchanged.
- **0.1.1** — Expanded theme-specific foreground roles and added a comprehensive CSS-derived typography inventory, with live visual specimens for each role. No runtime styling or token values changed.
- **0.1.0** — Initial inventory of the existing Wet Palette Studio UI. Consolidated effective tokens into a runtime stylesheet; moved unchanged component rules into a shared stylesheet; added a specimen guide and maintenance checklist.
